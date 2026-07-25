


const properties = [
  { id: 1, title: "Villa Sunset", city: "Marrakech", price: 1200, rating: 4.8, hasPool: true },
  { id: 2, title: "Riad Medina", city: "Fes", price: 800, rating: 4.5, hasPool: false },
  { id: 3, title: "Ocean View Apartment", city: "Agadir", price: 950, rating: 4.7, hasPool: false },
  { id: 4, title: "Luxury Villa", city: "Casablanca", price: 2000, rating: 4.9, hasPool: true },
  { id: 5, title: "Budget Room", city: "Rabat", price: 400, rating: 4.0, hasPool: false },
  { id: 6, title: "Beach House", city: "Essaouira", price: 1100, rating: 4.6, hasPool: true }
];


const {};

for (let i = 0 ; i < properties.length ; i++ ) {
  // if ( )
  
}





//exercice js 

// 1

const properties = [
  { id: 1, title: "Villa Sunset", city: "Marrakech", price: 1200, rating: 4.8, hasPool: true },
  { id: 2, title: "Riad Medina", city: "Fes", price: 800, rating: 4.5, hasPool: false },
  { id: 3, title: "Ocean View Apartment", city: "Agadir", price: 950, rating: 4.7, hasPool: false },
  { id: 4, title: "Luxury Villa", city: "Casablanca", price: 2000, rating: 4.9, hasPool: true },
  { id: 5, title: "Budget Room", city: "Rabat", price: 400, rating: 4.0, hasPool: false },
  { id: 6, title: "Beach House", city: "Essaouira", price: 1100, rating: 4.6, hasPool: true }
];



for (let i = 0 ; i < properties.length ; i++) {
    
    let pro = properties [i] ;
    
    console.log (pro.title);
    
}

//2
const properties = [
  { id: 1, title: "Villa Sunset", city: "Marrakech", price: 1200, rating: 4.8, hasPool: true },
  { id: 2, title: "Riad Medina", city: "Fes", price: 800, rating: 4.5, hasPool: false },
  { id: 3, title: "Ocean View Apartment", city: "Agadir", price: 950, rating: 4.7, hasPool: false },
  { id: 4, title: "Luxury Villa", city: "Casablanca", price: 2000, rating: 4.9, hasPool: true },
  { id: 5, title: "Budget Room", city: "Rabat", price: 400, rating: 4.0, hasPool: false },
  { id: 6, title: "Beach House", city: "Essaouira", price: 1100, rating: 4.6, hasPool: true }
];



for (let i = 0 ; i < properties.length ; i++) {
    
    let pro = properties [i] ;
    
    console.log (pro.city);
    
}

//3

const properties = [
  { id: 1, title: "Villa Sunset", city: "Marrakech", price: 1200, rating: 4.8, hasPool: true },
  { id: 2, title: "Riad Medina", city: "Fes", price: 800, rating: 4.5, hasPool: false },
  { id: 3, title: "Ocean View Apartment", city: "Agadir", price: 950, rating: 4.7, hasPool: false },
  { id: 4, title: "Luxury Villa", city: "Casablanca", price: 2000, rating: 4.9, hasPool: true },
  { id: 5, title: "Budget Room", city: "Rabat", price: 400, rating: 4.0, hasPool: false },
  { id: 6, title: "Beach House", city: "Essaouira", price: 1100, rating: 4.6, hasPool: true }
];

let min = properties[0];

for (let i = 0 ; i < properties.length ; i++) {
    
    let pro = properties [i] ;
    
    if (pro.price < min.price ) {
        min = pro ;
    }
    
}
console.log(min.title);






const properties = [
  { id: 1, title: "Villa Sunset", city: "Marrakech", price: 1200, rating: 4.8, hasPool: true },
  { id: 2, title: "Riad Medina", city: "Fes", price: 800, rating: 4.5, hasPool: false },
  { id: 3, title: "Ocean View Apartment", city: "Agadir", price: 950, rating: 4.7, hasPool: false },
  { id: 4, title: "Luxury Villa", city: "Casablanca", price: 2000, rating: 4.9, hasPool: true },
  { id: 5, title: "Budget Room", city: "Rabat", price: 400, rating: 4.0, hasPool: false },
  { id: 6, title: "Beach House", city: "Essaouira", price: 1100, rating: 4.6, hasPool: true }
];



let min = properties[0] ; // hna kay3ti awel value 9dima 
 // katb9a value fix 1200 

for (let i = 0 ; i < properties.length ; i++ ) {
    let pro = properties[i] ; // yb9a ymchi 3la kul array bo7do 
    // value katbdel 0 id1 1200 1 id2 800 2 id3 950  ...
    if (pro.price < min.price) { // 800 < 1200 yes nedekhelo l condition
        min = pro ;  // avant rah 9ima dyal min hya 1200 // pro fiha 800 min yakhed value w 9ima dyal pro ywli ta f min 800 
        
        
    }
}

console.log(min.title);







const properties = [
  { id: 1, title: "Villa Sunset", city: "Marrakech", price: 1200, rating: 4.8, hasPool: true },
  { id: 2, title: "Riad Medina", city: "Fes", price: 800, rating: 4.5, hasPool: false },
  { id: 3, title: "Ocean View Apartment", city: "Agadir", price: 950, rating: 4.7, hasPool: false },
  { id: 4, title: "Luxury Villa", city: "Casablanca", price: 2000, rating: 4.9, hasPool: true },
  { id: 5, title: "Budget Room", city: "Rabat", price: 400, rating: 4.0, hasPool: false },
  { id: 6, title: "Beach House", city: "Essaouira", price: 1100, rating: 4.6, hasPool: true }
];



let min = properties[0] ; // hna kay3ti awel value 9dima 
 // katb9a value fix 1200 

for (let i = 0 ; i < properties.length ; i++ ) {
    let pro = properties[i] ; // yb9a ymchi 3la kul array bo7do 
    // value katbdel 0 id1 1200 1 id2 800 2 id3 950  ...
    if (pro.price < min.price) { // 800 < 1200 yes nedekhelo l condition
        min = pro ;  // avant rah 9ima dyal min hya 1200 // pro fiha 800 min yakhed value w 9ima dyal pro ywli ta f min 800 
        
        
    }
}

console.log(min.title);






//autre exercice 

const properties = [
  { id: 1, title: "Villa Sunset", city: "Marrakech", price: 1200, rating: 4.8, hasPool: true },
  { id: 2, title: "Riad Medina", city: "Fes", price: 800, rating: 4.5, hasPool: false },
  { id: 3, title: "Ocean View Apartment", city: "Agadir", price: 950, rating: 4.7, hasPool: false },
  { id: 4, title: "Luxury Villa", city: "Casablanca", price: 2000, rating: 4.9, hasPool: true },
  { id: 5, title: "Budget Room", city: "Rabat", price: 400, rating: 4.0, hasPool: false },
  { id: 6, title: "Beach House", city: "Essaouira", price: 1100, rating: 4.6, hasPool: true }
];


let count = 0 ;

for (let i = 0 ; i < properties.length ; i++ ) {
    let pro = properties [i];
    
    if (pro.hasPool === true ) {
        count ++ ;
    }
}

console.log (count);





const users = [
  { id: 1, name: "Amine", active: true },
  { id: 2, name: "Sara", active: false },
  { id: 3, name: "Yassine", active: true }
];

 let count = 0 ;
for (let i = 0 ; i < users.length ; i++ ) {
    let user = users [i] ;
    
    if (user.active === true) {
        count ++;
    }
    
}
console.log(count);




//4
const properties = [
  { id: 1, title: "Villa Sunset", city: "Marrakech", price: 1200, rating: 4.8, hasPool: true },
  { id: 2, title: "Riad Medina", city: "Fes", price: 800, rating: 4.5, hasPool: false },
  { id: 3, title: "Ocean View Apartment", city: "Agadir", price: 950, rating: 4.7, hasPool: false },
  { id: 4, title: "Luxury Villa", city: "Casablanca", price: 2000, rating: 4.9, hasPool: true },
  { id: 5, title: "Budget Room", city: "Rabat", price: 400, rating: 4.0, hasPool: false },
  { id: 6, title: "Beach House", city: "Essaouira", price: 1100, rating: 4.6, hasPool: true }
];


let max = properties [0]; // darori ybda b value 0 hya id1

for (let i = 0 ; i < properties.length ; i++) {
    let pro = properties [i] ; // i hya index array 0 id1 1 id2 2 id3 
    
    if (pro.price > max.price) {
        max = pro ; 
    }
}
console.log (max.title);



//5

const properties = [
  { id: 1, title: "Villa Sunset", city: "Marrakech", price: 1200, rating: 4.8, hasPool: true },
  { id: 2, title: "Riad Medina", city: "Fes", price: 800, rating: 4.5, hasPool: false },
  { id: 3, title: "Ocean View Apartment", city: "Agadir", price: 950, rating: 4.7, hasPool: false },
  { id: 4, title: "Luxury Villa", city: "Casablanca", price: 2000, rating: 4.9, hasPool: true },
  { id: 5, title: "Budget Room", city: "Rabat", price: 400, rating: 4.0, hasPool: false },
  { id: 6, title: "Beach House", city: "Essaouira", price: 1100, rating: 4.6, hasPool: true }
];


let count = 0 ;

for (let i = 0 ; i < properties.length ; i++ ) {
    let pro = properties [i];
    
    if (pro.hasPool === true ) {
        count ++ ;
    }
}

console.log (count);



// 6


const properties = [
  { id: 1, title: "Villa Sunset", city: "Marrakech", price: 1200, rating: 4.8, hasPool: true },
  { id: 2, title: "Riad Medina", city: "Fes", price: 800, rating: 4.5, hasPool: false },
  { id: 3, title: "Ocean View Apartment", city: "Agadir", price: 950, rating: 4.7, hasPool: false },
  { id: 4, title: "Luxury Villa", city: "Casablanca", price: 2000, rating: 4.9, hasPool: true },
  { id: 5, title: "Budget Room", city: "Rabat", price: 400, rating: 4.0, hasPool: false },
  { id: 6, title: "Beach House", city: "Essaouira", price: 1100, rating: 4.6, hasPool: true }
];


//let proper = properties [] ;
 let proper = [] ; // 3lach kandiro hadi w makandiroch let proper = properties [] ;
for (let i = 0 ; i < properties.length ; i++ ) {
    
    let pro = properties [i] ;
    
    if (pro.price < 1000 ) {  
        proper.push(pro); // 3lach kandiro hadi surtout dik push
    }
}
console.log (proper);



//7

const properties = [
  { id: 1, title: "Villa Sunset", city: "Marrakech", price: 1200, rating: 4.8, hasPool: true },
  { id: 2, title: "Riad Medina", city: "Fes", price: 800, rating: 4.5, hasPool: false },
  { id: 3, title: "Ocean View Apartment", city: "Agadir", price: 950, rating: 4.7, hasPool: false },
  { id: 4, title: "Luxury Villa", city: "Casablanca", price: 2000, rating: 4.9, hasPool: true },
  { id: 5, title: "Budget Room", city: "Rabat", price: 400, rating: 4.0, hasPool: false },
  { id: 6, title: "Beach House", city: "Essaouira", price: 1100, rating: 4.6, hasPool: true }
];


let proper = [] ;

for (let i = 0 ; i < properties.length ; i++) {
    let pro = properties [i] ;
    
    if (pro.rating >= 4.7) {
        proper.push(pro) ;
    }
}
console.log(proper);




//8

const properties = [
  { id: 1, title: "Villa Sunset", city: "Marrakech", price: 1200, rating: 4.8, hasPool: true },
  { id: 2, title: "Riad Medina", city: "Fes", price: 800, rating: 4.5, hasPool: false },
  { id: 3, title: "Ocean View Apartment", city: "Agadir", price: 950, rating: 4.7, hasPool: false },
  { id: 4, title: "Luxury Villa", city: "Casablanca", price: 2000, rating: 4.9, hasPool: true },
  { id: 5, title: "Budget Room", city: "Rabat", price: 400, rating: 4.0, hasPool: false },
  { id: 6, title: "Beach House", city: "Essaouira", price: 1100, rating: 4.6, hasPool: true }
];


let found = null ; //3lach kandiro hadi w machi chi 7aja khra

for (let i = 0 ; i < properties.length ; i++) {
    let pro = properties[i];
    
    if (pro.id === 3) { // 3lach kandiro had ster 
        found = pro ;  // 3lach kandiro had ster 
    }
}
console.log(found);


//9


const users = [
  { id: 1, name: "Amine", role: "user", active: true },
  { id: 2, name: "Sara", role: "admin", active: true },
  { id: 3, name: "Yassine", role: "user", active: false },
  { id: 4, name: "Hajar", role: "user", active: true },
  { id: 5, name: "Omar", role: "user", active: false }
];


let found = null ;

for (let i = 0 ; i < users.length ; i++) {
    let pro = users [i];
    
    if (pro.name === "Sara") {
        found = pro ;
    }
}
console.log(found);


//10
const users = [
  { id: 1, name: "Amine", role: "user", active: true },
  { id: 2, name: "Sara", role: "admin", active: true },
  { id: 3, name: "Yassine", role: "user", active: false },
  { id: 4, name: "Hajar", role: "user", active: true },
  { id: 5, name: "Omar", role: "user", active: false }
];

let count = 0 ; 

for (let i = 0 ; i < users.length ; i++) {
    let pro = users [i] ;
    
    if (pro.active === true) {
        count ++ ;
    }
}
console.log(count);


//11

const users = [
  { id: 1, name: "Amine", role: "user", active: true },
  { id: 2, name: "Sara", role: "admin", active: true },
  { id: 3, name: "Yassine", role: "user", active: false },
  { id: 4, name: "Hajar", role: "user", active: true },
  { id: 5, name: "Omar", role: "user", active: false }
];


let proper = [];

for (let i = 0 ; i < users.length ; i++) {
    let pro = users [i];
    
    if (pro.role === "user") {
        proper.push(pro);
    }
}
console.log(proper);


//12

const users = [
  { id: 1, name: "Amine", role: "user", active: true },
  { id: 2, name: "Sara", role: "admin", active: true },
  { id: 3, name: "Yassine", role: "user", active: false },
  { id: 4, name: "Hajar", role: "user", active: true },
  { id: 5, name: "Omar", role: "user", active: false }
];


let proper = [];

for (let i = 0 ; i < users.length ; i++) {
    let pro = users[i];
    
    if (pro.active === false) {
        proper.push(pro);
    }
}
console.log(proper);


// 13
const users = [
  { id: 1, name: "Amine", role: "user", active: true },
  { id: 2, name: "Sara", role: "admin", active: true },
  { id: 3, name: "Yassine", role: "user", active: false },
  { id: 4, name: "Hajar", role: "user", active: true },
  { id: 5, name: "Omar", role: "user", active: false }
];


for (let i = 0 ; i < users.length ; i++) {
    let user = users [i] ;
    
    if (user.active === true ) {
        
        console.log(user.name);
    }
}

//14
const announcements = [
  { id: 1, title: "Phone lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 2, messages_count: 3, year: 2024 },
  { id: 2, title: "Bag found", type: "found", status: "resolved", city: "Oujda", user_id: 2, reports_count: 0, messages_count: 1, year: 2023 },
  { id: 3, title: "Keys lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 4, messages_count: 2, year: 2025 },
  { id: 4, title: "Watch found", type: "found", status: "active", city: "Rabat", user_id: 4, reports_count: 1, messages_count: 0, year: 2026 },
  { id: 5, title: "Card lost", type: "lost", status: "resolved", city: "Casablanca", user_id: 3, reports_count: 3, messages_count: 5, year: 2022 }
];


let count = 0 ;

for (let i = 0 ; i < announcements.length ; i++) {
    let annonc = announcements [i];
    
    if (annonc.status === "active") {
        count ++ ;
    }
}
console.log (count);


// 15 

const announcements = [
  { id: 1, title: "Phone lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 2, messages_count: 3, year: 2024 },
  { id: 2, title: "Bag found", type: "found", status: "resolved", city: "Oujda", user_id: 2, reports_count: 0, messages_count: 1, year: 2023 },
  { id: 3, title: "Keys lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 4, messages_count: 2, year: 2025 },
  { id: 4, title: "Watch found", type: "found", status: "active", city: "Rabat", user_id: 4, reports_count: 1, messages_count: 0, year: 2026 },
  { id: 5, title: "Card lost", type: "lost", status: "resolved", city: "Casablanca", user_id: 3, reports_count: 3, messages_count: 5, year: 2022 }
];


let annonc = [] ;

for (let i = 0 ; i < announcements.length ; i++) {
    let ann = announcements [i];
    
    if (ann.type === "lost") {
        annonc.push(ann) ; // push katzid b7al add 
    }
}
console.log(annonc);

//16

const announcements = [
  { id: 1, title: "Phone lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 2, messages_count: 3, year: 2024 },
  { id: 2, title: "Bag found", type: "found", status: "resolved", city: "Oujda", user_id: 2, reports_count: 0, messages_count: 1, year: 2023 },
  { id: 3, title: "Keys lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 4, messages_count: 2, year: 2025 },
  { id: 4, title: "Watch found", type: "found", status: "active", city: "Rabat", user_id: 4, reports_count: 1, messages_count: 0, year: 2026 },
  { id: 5, title: "Card lost", type: "lost", status: "resolved", city: "Casablanca", user_id: 3, reports_count: 3, messages_count: 5, year: 2022 }
];


let annonc = [] ;

for (let i = 0 ; i < announcements.length ; i++) {
    let ann = announcements [i];
    
    if (ann.city === "Nador") {
        annonc.push(ann) ; // push katzid b7al add 
    }
}
console.log(annonc);


// 17

const announcements = [
  { id: 1, title: "Phone lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 2, messages_count: 3, year: 2024 },
  { id: 2, title: "Bag found", type: "found", status: "resolved", city: "Oujda", user_id: 2, reports_count: 0, messages_count: 1, year: 2023 },
  { id: 3, title: "Keys lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 4, messages_count: 2, year: 2025 },
  { id: 4, title: "Watch found", type: "found", status: "active", city: "Rabat", user_id: 4, reports_count: 1, messages_count: 0, year: 2026 },
  { id: 5, title: "Card lost", type: "lost", status: "resolved", city: "Casablanca", user_id: 3, reports_count: 3, messages_count: 5, year: 2022 }
];



let found = null ;

for (let i = 0 ; i < announcements.length ; i++) {
    let ann = announcements [i];
    
    if (ann.id === 4) {
        found = ann ;
    }
}

console.log (found);

// 18

const announcements = [
  { id: 1, title: "Phone lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 2, messages_count: 3, year: 2024 },
  { id: 2, title: "Bag found", type: "found", status: "resolved", city: "Oujda", user_id: 2, reports_count: 0, messages_count: 1, year: 2023 },
  { id: 3, title: "Keys lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 4, messages_count: 2, year: 2025 },
  { id: 4, title: "Watch found", type: "found", status: "active", city: "Rabat", user_id: 4, reports_count: 1, messages_count: 0, year: 2026 },
  { id: 5, title: "Card lost", type: "lost", status: "resolved", city: "Casablanca", user_id: 3, reports_count: 3, messages_count: 5, year: 2022 }
];


let index = -1 ; 

for (let i = 0; i < announcements.length; i++)  {
    let annonc = announcements [i] ; 
    
    if (annonc.status === "active") {
        index = i ;
        break ;
    }
}
console.log(index);


// 19 


const messages = [
  { id: 1, sender_id: 1, receiver_id: 2, body: "Salam", is_read: false },
  { id: 2, sender_id: 2, receiver_id: 1, body: "Merci", is_read: true },
  { id: 3, sender_id: 3, receiver_id: 1, body: "Is this yours?", is_read: false },
  { id: 4, sender_id: 1, receiver_id: 4, body: "Hello", is_read: false },
  { id: 5, sender_id: 4, receiver_id: 1, body: "Ok", is_read: true }
];

let count = 0 ;

for (let i = 0; i < messages.length; i++) {
    let annonc = messages [i];
    
    if (annonc.is_read === false) {
        count++ ;
    }
}
console.log(count);


//20

const messages = [
  { id: 1, sender_id: 1, receiver_id: 2, body: "Salam", is_read: false },
  { id: 2, sender_id: 2, receiver_id: 1, body: "Merci", is_read: true },
  { id: 3, sender_id: 3, receiver_id: 1, body: "Is this yours?", is_read: false },
  { id: 4, sender_id: 1, receiver_id: 4, body: "Hello", is_read: false },
  { id: 5, sender_id: 4, receiver_id: 1, body: "Ok", is_read: true }
];


let messi = [] ;

for (let i = 0 ; i < messages.length ; i++ ) {
    
    let mes = messages[i] ;
    
    if (mes.receiver_id === 1 ) {
        messi.push(mes);
    }
}

console.log(messi);














/////////////////////

const properties = [
  { id: 1, title: "Villa Sunset", city: "Marrakech", price: 1200, rating: 4.8, hasPool: true },
  { id: 2, title: "Riad Medina", city: "Fes", price: 800, rating: 4.5, hasPool: false },
  { id: 3, title: "Ocean View Apartment", city: "Agadir", price: 950, rating: 4.7, hasPool: false },
  { id: 4, title: "Luxury Villa", city: "Casablanca", price: 2000, rating: 4.9, hasPool: true },
  { id: 5, title: "Budget Room", city: "Rabat", price: 400, rating: 4.0, hasPool: false },
  { id: 6, title: "Beach House", city: "Essaouira", price: 1100, rating: 4.6, hasPool: true }
];

const users = [
  { id: 1, name: "Amine", role: "user", active: true },
  { id: 2, name: "Sara", role: "admin", active: true },
  { id: 3, name: "Yassine", role: "user", active: false },
  { id: 4, name: "Hajar", role: "user", active: true },
  { id: 5, name: "Omar", role: "user", active: false }
];

const announcements = [
  { id: 1, title: "Phone lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 2, messages_count: 3, year: 2024 },
  { id: 2, title: "Bag found", type: "found", status: "resolved", city: "Oujda", user_id: 2, reports_count: 0, messages_count: 1, year: 2023 },
  { id: 3, title: "Keys lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 4, messages_count: 2, year: 2025 },
  { id: 4, title: "Watch found", type: "found", status: "active", city: "Rabat", user_id: 4, reports_count: 1, messages_count: 0, year: 2026 },
  { id: 5, title: "Card lost", type: "lost", status: "resolved", city: "Casablanca", user_id: 3, reports_count: 3, messages_count: 5, year: 2022 }
];

const messages = [
  { id: 1, sender_id: 1, receiver_id: 2, body: "Salam", is_read: false },
  { id: 2, sender_id: 2, receiver_id: 1, body: "Merci", is_read: true },
  { id: 3, sender_id: 3, receiver_id: 1, body: "Is this yours?", is_read: false },
  { id: 4, sender_id: 1, receiver_id: 4, body: "Hello", is_read: false },
  { id: 5, sender_id: 4, receiver_id: 1, body: "Ok", is_read: true }
];

const reports = [
  { id: 1, user: "Amine", status: "pending", reason: "fake" },
  { id: 2, user: "Sara", status: "reviewed", reason: "spam" },
  { id: 3, user: "Amine", status: "pending", reason: "wrong info" },
  { id: 4, user: "Yassine", status: "pending", reason: "fake" },
  { id: 5, user: "Amine", status: "reviewed", reason: "spam" }
];
//21

const properties = [
  { id: 1, title: "Villa Sunset", city: "Marrakech", price: 1200, rating: 4.8, hasPool: true },
  { id: 2, title: "Riad Medina", city: "Fes", price: 800, rating: 4.5, hasPool: false },
  { id: 3, title: "Ocean View Apartment", city: "Agadir", price: 950, rating: 4.7, hasPool: false },
  { id: 4, title: "Luxury Villa", city: "Casablanca", price: 2000, rating: 4.9, hasPool: true },
  { id: 5, title: "Budget Room", city: "Rabat", price: 400, rating: 4.0, hasPool: false },
  { id: 6, title: "Beach House", city: "Essaouira", price: 1100, rating: 4.6, hasPool: true }
];


let total = 0 ;

for (let i = 0; i < properties.length; i++)  {
    let pro = properties[i];
    
    if (pro.price) {
        total = total + pro.price ;
    }
}
console.log(total);


// 22

const properties = [
  { id: 1, title: "Villa Sunset", city: "Marrakech", price: 1200, rating: 4.8, hasPool: true },
  { id: 2, title: "Riad Medina", city: "Fes", price: 800, rating: 4.5, hasPool: false },
  { id: 3, title: "Ocean View Apartment", city: "Agadir", price: 950, rating: 4.7, hasPool: false },
  { id: 4, title: "Luxury Villa", city: "Casablanca", price: 2000, rating: 4.9, hasPool: true },
  { id: 5, title: "Budget Room", city: "Rabat", price: 400, rating: 4.0, hasPool: false },
  { id: 6, title: "Beach House", city: "Essaouira", price: 1100, rating: 4.6, hasPool: true }
];


let total = 0 ;
let count = 0 ;

for (let i = 0; i < properties.length; i++)  {
    let pro = properties[i];
    
    if (pro.price) {
        total = total + pro.price ;
        count++;
    }
}
avg = total / count ;
console.log(avg);


// 23


const properties = [
  { id: 1, title: "Villa Sunset", city: "Marrakech", price: 1200, rating: 4.8, hasPool: true },
  { id: 2, title: "Riad Medina", city: "Fes", price: 800, rating: 4.5, hasPool: false },
  { id: 3, title: "Ocean View Apartment", city: "Agadir", price: 950, rating: 4.7, hasPool: false },
  { id: 4, title: "Luxury Villa", city: "Casablanca", price: 2000, rating: 4.9, hasPool: true },
  { id: 5, title: "Budget Room", city: "Rabat", price: 400, rating: 4.0, hasPool: false },
  { id: 6, title: "Beach House", city: "Essaouira", price: 1100, rating: 4.6, hasPool: true }
];


let total = 0 ;


for (let i = 0; i < properties.length; i++)  {
    let pro = properties[i];
    
    if (pro.hasPool === true ) {
        total = total + pro.price ;
        
    }
}

console.log(total);


//24

const properties = [
  { id: 1, title: "Villa Sunset", city: "Marrakech", price: 1200, rating: 4.8, hasPool: true },
  { id: 2, title: "Riad Medina", city: "Fes", price: 800, rating: 4.5, hasPool: false },
  { id: 3, title: "Ocean View Apartment", city: "Agadir", price: 950, rating: 4.7, hasPool: false },
  { id: 4, title: "Luxury Villa", city: "Casablanca", price: 2000, rating: 4.9, hasPool: true },
  { id: 5, title: "Budget Room", city: "Rabat", price: 400, rating: 4.0, hasPool: false },
  { id: 6, title: "Beach House", city: "Essaouira", price: 1100, rating: 4.6, hasPool: true }
];


let total = 0 ;
let count = 0 ;

for (let i = 0; i < properties.length; i++)  {
    let pro = properties[i];
    
    if (pro.price < 1200 ) {
        total = total + pro.rating ;
        count ++ ;
    }
}
avg = total / count ;
console.log(avg);


// 25

const properties = [
  { id: 1, title: "Villa Sunset", city: "Marrakech", price: 1200, rating: 4.8, hasPool: true },
  { id: 2, title: "Riad Medina", city: "Fes", price: 800, rating: 4.5, hasPool: false },
  { id: 3, title: "Ocean View Apartment", city: "Agadir", price: 950, rating: 4.7, hasPool: false },
  { id: 4, title: "Luxury Villa", city: "Casablanca", price: 2000, rating: 4.9, hasPool: true },
  { id: 5, title: "Budget Room", city: "Rabat", price: 400, rating: 4.0, hasPool: false },
  { id: 6, title: "Beach House", city: "Essaouira", price: 1100, rating: 4.6, hasPool: true }
];


let prop = [] ;

for (let i = 0; i < properties.length; i++)  {
    let pro = properties[i];
    
    if (pro.rating > 4.6 ) {
        prop.push(pro);
    }
}

console.log(prop);


//26


const properties = [
  { id: 1, title: "Villa Sunset", city: "Marrakech", price: 1200, rating: 4.8, hasPool: true },
  { id: 2, title: "Riad Medina", city: "Fes", price: 800, rating: 4.5, hasPool: false },
  { id: 3, title: "Ocean View Apartment", city: "Agadir", price: 950, rating: 4.7, hasPool: false },
  { id: 4, title: "Luxury Villa", city: "Casablanca", price: 2000, rating: 4.9, hasPool: true },
  { id: 5, title: "Budget Room", city: "Rabat", price: 400, rating: 4.0, hasPool: false },
  { id: 6, title: "Beach House", city: "Essaouira", price: 1100, rating: 4.6, hasPool: true }
];



let cheap = [];
let expensive = [] ;

for (let i = 0; i < properties.length; i++)  {
    let pro = properties [i];
    
    if (pro.price < 1000) {
        cheap.push(pro) ;
    }
    else {
        expensive.push(pro) ;
    }
}
console.log("cheap :" , cheap  ,"expensive :", expensive);

// 27

const properties = [
  { id: 1, title: "Villa Sunset", city: "Marrakech", price: 1200, rating: 4.8, hasPool: true },
  { id: 2, title: "Riad Medina", city: "Fes", price: 800, rating: 4.5, hasPool: false },
  { id: 3, title: "Ocean View Apartment", city: "Agadir", price: 950, rating: 4.7, hasPool: false },
  { id: 4, title: "Luxury Villa", city: "Casablanca", price: 2000, rating: 4.9, hasPool: true },
  { id: 5, title: "Budget Room", city: "Rabat", price: 400, rating: 4.0, hasPool: false },
  { id: 6, title: "Beach House", city: "Essaouira", price: 1100, rating: 4.6, hasPool: true }
];


let result = {} ;

for (let i = 0; i < properties.length; i++)  {
    let pro = properties [i];
    let key = pro.city ; // {key , value}
    
    if (result[key] === undefined) {
        result[key] = 1 ;
    } else {
        result [key] ++ ;
    }
}
console.log(result);



// 28 

const properties = [
  { id: 1, title: "Villa Sunset", city: "Marrakech", price: 1200, rating: 4.8, hasPool: true },
  { id: 2, title: "Riad Medina", city: "Fes", price: 800, rating: 4.5, hasPool: false },
  { id: 3, title: "Ocean View Apartment", city: "Agadir", price: 950, rating: 4.7, hasPool: false },
  { id: 4, title: "Luxury Villa", city: "Casablanca", price: 2000, rating: 4.9, hasPool: true },
  { id: 5, title: "Budget Room", city: "Rabat", price: 400, rating: 4.0, hasPool: false },
  { id: 6, title: "Beach House", city: "Essaouira", price: 1100, rating: 4.6, hasPool: true }
];


let grp_count = {} ;

for (let i = 0 ; i < properties.length ; i++) {
    let pro = properties [i] ;
    let key = pro.hasPool ;
    
    if (grp_count[key] === undefined) {
        grp_count[key] = 1 ;
    } else {
        grp_count[key] ++ ;
}
}
console.log(grp_count);


//29

const properties = [
  { id: 1, title: "Villa Sunset", city: "Marrakech", price: 1200, rating: 4.8, hasPool: true },
  { id: 2, title: "Riad Medina", city: "Fes", price: 800, rating: 4.5, hasPool: false },
  { id: 3, title: "Ocean View Apartment", city: "Agadir", price: 950, rating: 4.7, hasPool: false },
  { id: 4, title: "Luxury Villa", city: "Casablanca", price: 2000, rating: 4.9, hasPool: true },
  { id: 5, title: "Budget Room", city: "Rabat", price: 400, rating: 4.0, hasPool: false },
  { id: 6, title: "Beach House", city: "Essaouira", price: 1100, rating: 4.6, hasPool: true }
];


let max = properties[0] ;

for (let i = 0 ; i < properties.length ; i++) {
    let pro = properties[i] ;
    
    if (pro.rating > max.rating) {
        max = pro ;  
    }
}
console.log(max);  // bgha gha city dir console.log(max.city);


// 30

const properties = [
  { id: 1, title: "Villa Sunset", city: "Marrakech", price: 1200, rating: 4.8, hasPool: true },
  { id: 2, title: "Riad Medina", city: "Fes", price: 800, rating: 4.5, hasPool: false },
  { id: 3, title: "Ocean View Apartment", city: "Agadir", price: 950, rating: 4.7, hasPool: false },
  { id: 4, title: "Luxury Villa", city: "Casablanca", price: 2000, rating: 4.9, hasPool: true },
  { id: 5, title: "Budget Room", city: "Rabat", price: 400, rating: 4.0, hasPool: false },
  { id: 6, title: "Beach House", city: "Essaouira", price: 1100, rating: 4.6, hasPool: true }
];

let min = properties[0];

for (let i = 0 ; i < properties.length ; i++) {
    let pro = properties[i];
    
    if (pro.rating < min.rating) {
        min = pro ;
    }
}

console.log(min);  //ila bghit city wla price na9es wla title ndir console.log(min.price);  console.log(min.title);

//31

const announcements = [
  { id: 1, title: "Phone lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 2, messages_count: 3, year: 2024 },
  { id: 2, title: "Bag found", type: "found", status: "resolved", city: "Oujda", user_id: 2, reports_count: 0, messages_count: 1, year: 2023 },
  { id: 3, title: "Keys lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 4, messages_count: 2, year: 2025 },
  { id: 4, title: "Watch found", type: "found", status: "active", city: "Rabat", user_id: 4, reports_count: 1, messages_count: 0, year: 2026 },
  { id: 5, title: "Card lost", type: "lost", status: "resolved", city: "Casablanca", user_id: 3, reports_count: 3, messages_count: 5, year: 2022 }
];



let total = 0 ;

for (let i = 0 ; i < announcements.length ; i++)  {
    
    let annonc = announcements[i];
    
    if (annonc.reports_count) {
        total = total + annonc.reports_count;
    }
}
console.log(total);




//32

const announcements = [
  { id: 1, title: "Phone lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 2, messages_count: 3, year: 2024 },
  { id: 2, title: "Bag found", type: "found", status: "resolved", city: "Oujda", user_id: 2, reports_count: 0, messages_count: 1, year: 2023 },
  { id: 3, title: "Keys lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 4, messages_count: 2, year: 2025 },
  { id: 4, title: "Watch found", type: "found", status: "active", city: "Rabat", user_id: 4, reports_count: 1, messages_count: 0, year: 2026 },
  { id: 5, title: "Card lost", type: "lost", status: "resolved", city: "Casablanca", user_id: 3, reports_count: 3, messages_count: 5, year: 2022 }
];


let total = 0 ;

for (let i = 0 ; i < announcements.length ; i++)  {
    let annonc = announcements [i];
    
    if (annonc.status === "active") {
        total = total + annonc.reports_count ;
    }
}
console.log(total);


//33


const announcements = [
  { id: 1, title: "Phone lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 2, messages_count: 3, year: 2024 },
  { id: 2, title: "Bag found", type: "found", status: "resolved", city: "Oujda", user_id: 2, reports_count: 0, messages_count: 1, year: 2023 },
  { id: 3, title: "Keys lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 4, messages_count: 2, year: 2025 },
  { id: 4, title: "Watch found", type: "found", status: "active", city: "Rabat", user_id: 4, reports_count: 1, messages_count: 0, year: 2026 },
  { id: 5, title: "Card lost", type: "lost", status: "resolved", city: "Casablanca", user_id: 3, reports_count: 3, messages_count: 5, year: 2022 }
];


let total = 0 ;
let count = 0 ;

for (let i = 0 ; i < announcements.length ; i++) {
    let annonc = announcements[i];
    
    if (annonc.year >= 2024) {
        total = total + annonc.reports_count ;
        count ++ ;
    }
}
avg = total / count ;


console.log(avg);


//34


const announcements = [
  { id: 1, title: "Phone lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 2, messages_count: 3, year: 2024 },
  { id: 2, title: "Bag found", type: "found", status: "resolved", city: "Oujda", user_id: 2, reports_count: 0, messages_count: 1, year: 2023 },
  { id: 3, title: "Keys lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 4, messages_count: 2, year: 2025 },
  { id: 4, title: "Watch found", type: "found", status: "active", city: "Rabat", user_id: 4, reports_count: 1, messages_count: 0, year: 2026 },
  { id: 5, title: "Card lost", type: "lost", status: "resolved", city: "Casablanca", user_id: 3, reports_count: 3, messages_count: 5, year: 2022 }
];


let annonc = [];

for (let i = 0 ; i < announcements.length ; i++) {
    let ann = announcements[i];
    
    if (ann.messages_count > 0) {
        annonc.push(ann);
    }
}
console.log(annonc);


//35


const announcements = [
  { id: 1, title: "Phone lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 2, messages_count: 3, year: 2024 },
  { id: 2, title: "Bag found", type: "found", status: "resolved", city: "Oujda", user_id: 2, reports_count: 0, messages_count: 1, year: 2023 },
  { id: 3, title: "Keys lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 4, messages_count: 2, year: 2025 },
  { id: 4, title: "Watch found", type: "found", status: "active", city: "Rabat", user_id: 4, reports_count: 1, messages_count: 0, year: 2026 },
  { id: 5, title: "Card lost", type: "lost", status: "resolved", city: "Casablanca", user_id: 3, reports_count: 3, messages_count: 5, year: 2022 }
];


let annonc = [];

for (let i = 0 ; i < announcements.length ; i++) {
    let ann = announcements[i];
    
    if (ann.status === "active" && ann.type === "lost") {
        annonc.push(ann);
    }
}

console.log(annonc);
 

// 36

const announcements = [
  { id: 1, title: "Phone lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 2, messages_count: 3, year: 2024 },
  { id: 2, title: "Bag found", type: "found", status: "resolved", city: "Oujda", user_id: 2, reports_count: 0, messages_count: 1, year: 2023 },
  { id: 3, title: "Keys lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 4, messages_count: 2, year: 2025 },
  { id: 4, title: "Watch found", type: "found", status: "active", city: "Rabat", user_id: 4, reports_count: 1, messages_count: 0, year: 2026 },
  { id: 5, title: "Card lost", type: "lost", status: "resolved", city: "Casablanca", user_id: 3, reports_count: 3, messages_count: 5, year: 2022 }
];


let result = {};

for (let i = 0 ; i < announcements.length ; i++) {
    let annonc = announcements [i] ;
    let key = annonc.status ;
    
    
    if (result[key] === undefined) {
        result[key] = 1 ;
    } else {
        result [key] ++ ;
    }
}

console.log(result);
 

//37

const announcements = [
  { id: 1, title: "Phone lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 2, messages_count: 3, year: 2024 },
  { id: 2, title: "Bag found", type: "found", status: "resolved", city: "Oujda", user_id: 2, reports_count: 0, messages_count: 1, year: 2023 },
  { id: 3, title: "Keys lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 4, messages_count: 2, year: 2025 },
  { id: 4, title: "Watch found", type: "found", status: "active", city: "Rabat", user_id: 4, reports_count: 1, messages_count: 0, year: 2026 },
  { id: 5, title: "Card lost", type: "lost", status: "resolved", city: "Casablanca", user_id: 3, reports_count: 3, messages_count: 5, year: 2022 }
];


let result = {};

for (let i = 0 ; i < announcements.length ; i++)  {
    let annonc = announcements[i];
    let key = annonc.type ;
    
    if (result[key] === undefined) {
        result[key] = 1 ;
    } else {
        result[key]++;
    }
}
console.log(result);
 

//38


const announcements = [
  { id: 1, title: "Phone lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 2, messages_count: 3, year: 2024 },
  { id: 2, title: "Bag found", type: "found", status: "resolved", city: "Oujda", user_id: 2, reports_count: 0, messages_count: 1, year: 2023 },
  { id: 3, title: "Keys lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 4, messages_count: 2, year: 2025 },
  { id: 4, title: "Watch found", type: "found", status: "active", city: "Rabat", user_id: 4, reports_count: 1, messages_count: 0, year: 2026 },
  { id: 5, title: "Card lost", type: "lost", status: "resolved", city: "Casablanca", user_id: 3, reports_count: 3, messages_count: 5, year: 2022 }
];


let result = {};

for (let i = 0 ; i < announcements.length ; i++)  {
    let annonc = announcements[i];
    let key = annonc.city ; // key dyal city hya nador w value che7al men mera m3aweda nador f array og object
    
    if (result[key] === undefined) {
        result[key] = 1 ;
    } else {
        result[key]++;
    }
}
console.log(result);
 

//39

const announcements = [
  { id: 1, title: "Phone lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 2, messages_count: 3, year: 2024 },
  { id: 2, title: "Bag found", type: "found", status: "resolved", city: "Oujda", user_id: 2, reports_count: 0, messages_count: 1, year: 2023 },
  { id: 3, title: "Keys lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 4, messages_count: 2, year: 2025 },
  { id: 4, title: "Watch found", type: "found", status: "active", city: "Rabat", user_id: 4, reports_count: 1, messages_count: 0, year: 2026 },
  { id: 5, title: "Card lost", type: "lost", status: "resolved", city: "Casablanca", user_id: 3, reports_count: 3, messages_count: 5, year: 2022 }
];


let result = {};

for (let i = 0 ; i < announcements.length ; i++)  {
    let annonc = announcements[i];
    let key = annonc.user_id ;
    
    if (result[key] === undefined) {
        result[key] = 1 ;
    } else {
        result[key]++;
    }
}
console.log(result);
 

//40


const announcements = [
  { id: 1, title: "Phone lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 2, messages_count: 3, year: 2024 },
  { id: 2, title: "Bag found", type: "found", status: "resolved", city: "Oujda", user_id: 2, reports_count: 0, messages_count: 1, year: 2023 },
  { id: 3, title: "Keys lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 4, messages_count: 2, year: 2025 },
  { id: 4, title: "Watch found", type: "found", status: "active", city: "Rabat", user_id: 4, reports_count: 1, messages_count: 0, year: 2026 },
  { id: 5, title: "Card lost", type: "lost", status: "resolved", city: "Casablanca", user_id: 3, reports_count: 3, messages_count: 5, year: 2022 }
];


let result = {};

for (let i = 0 ; i < announcements.length ; i++)  {
    let annonc = announcements[i];
    let key = annonc.user_id ;
    
    if (result[key] === undefined) {
        result[key] = 1 ;
    } else {
        result[key]++;
    }
}

let maxUserId = null ; // 3lach derrna had ster 
let maxCount = 0 ;   // 3lach derrna had ster 

for (let key in result ) {   // 3lach derrna had ster  surtout dik in 3lch 
    if (result [key] > maxCount) {   // 3lach derrna had ster
        maxCount = result [key] ;    // 3lach derrna had ster
        maxUserId = key ;      // 3lach derrna had ster
    }
}
console.log(maxUserId);   // 3lach derrna had ster
 










const announcements = [
  { id: 1, title: "Phone lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 2, messages_count: 3, year: 2024 },
  { id: 2, title: "Bag found", type: "found", status: "resolved", city: "Oujda", user_id: 2, reports_count: 0, messages_count: 1, year: 2023 },
  { id: 3, title: "Keys lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 4, messages_count: 2, year: 2025 },
  { id: 4, title: "Watch found", type: "found", status: "active", city: "Rabat", user_id: 4, reports_count: 1, messages_count: 0, year: 2026 },
  { id: 5, title: "Card lost", type: "lost", status: "resolved", city: "Casablanca", user_id: 3, reports_count: 3, messages_count: 5, year: 2022 }
];


let result = {};

for (let i = 0 ; i < announcements.length ; i++)  {
    let annonc = announcements[i];
    let key = annonc.user_id ;
    
    if (result[key] === undefined) {
        result[key] = 1 ;
    } else {
        result[key]++;
    }
}

let maxUserId = null ; // bach ne3erfo user id li 3ndo akbar count f debut mazal ma3rfnach dakchi 3lch derna null mazal ma3ndich user 
let maxCount = 0 ;   // bach nekhezno akbar count l9inah 7ta daba f debut mazal machefna ta count alors 0 w 0 7itach ay count ykon 1 2 3 w kolhom kbar men 0 

for (let key in result ) {   // dernaha 7it result object machi array f array kansete3mlo for normal 7it 3ndna index 0 1 2 3 walakin f object 3ndna keys   1:2 2:1 3:1 4:1 ida bghina ndozo 3la 1 2 3 4 hado homa keys 
 // in hya doz 3la jami3 keys li kaynin dakhil result 
 // 1 dor key = 1   2 dor key = 2   3 dora key = 3    4 dora key = 4 
 
 // ndozo 3la keys dyal object 
 
// for (let key in result ) key hya user id 1 2 3 4 w result hya che7al men mra m3awed user id 1 m3awed 2 fois y3ni result hya 2 1 1 1  1:2 2:1 3:1 4:1 

// let result = {1:2 , 2:1 , 3:1 , 4:1}
// result[key] f dora 1 hya key = 1 alrs result[1] w natija hya 2 
// dora 2 key = 2 result [2] natija 1
// dora 3 key = 3 result[3] natija hya 1 
//  dora 4 key = 4 result[4] natija hya 1 
// result[key] hewa 2 1 1 1 
// w key hewa       1 2 3 4 
// user id = 1 2 3 4  
// count   = 2 1 1 1
 
 if (result [key] > maxCount) {   // if bach n9arno  dora 1 key = 1  result[key] hya result [1]  w natija hya 2 y3ni if (2>0) true 
 // hna kanswelo wach count dyal had user kber men akbar count li 3ndi 
 // wach l9ina count akbar 
        maxCount = result [key] ;    // dernaha 7it l9ina count akbar alrs nbedlo maxcount li kant flwel 0 tereje3 daba 2 7it l9ina f          result[1]=2 alrs maxCount= 2 y3ndi daba akbar count l9ina 7ta daba hewa 2
        // khezen akbar count 
        maxUserId = key ;      // dernaha 7it machi ghir count li mohim 7ta user li 3ndo had count mohim 
        // key = 1 hewa result[1]=2 alrs maxUserId = key hya maxUserId = 1 
        // user li 3ndo akbar count 7ta daba hewa user 1 
        // khezen user dyal had count 
    }
}
console.log(maxUserId);   // 7it f question metlob tkherej user id li 3ndo akbar annoncement li m3awedlo user id bezaf hewa li tkherjo ma9alch kherej count 


// wach had count kber men count li 3ndi ida yes bdel maxcount w 7fed w khezen user id dyalo ida la khlih kif rah 

// key hewa user id w result[key]  hya count dyal user 














const announcements = [
  { id: 1, title: "Phone lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 2, messages_count: 3, year: 2024 },
  { id: 2, title: "Bag found", type: "found", status: "resolved", city: "Oujda", user_id: 2, reports_count: 0, messages_count: 1, year: 2023 },
  { id: 3, title: "Keys lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 4, messages_count: 2, year: 2025 },
  { id: 4, title: "Watch found", type: "found", status: "active", city: "Rabat", user_id: 4, reports_count: 1, messages_count: 0, year: 2026 },
  { id: 5, title: "Card lost", type: "lost", status: "resolved", city: "Casablanca", user_id: 3, reports_count: 3, messages_count: 5, year: 2022 }
];


let result = {};

for (let i = 0 ; i < announcements.length ; i++)  {
    let annonc = announcements[i];
    let key = annonc.user_id ;
    
    if (result[key] === undefined) {
        result[key] = 1 ;
    } else {
        result[key]++;
    }
}

let maxUserId = null ; // bach ne3erfo user id li 3ndo akbar count f debut mazal ma3rfnach dakchi 3lch derna null mazal ma3ndich user 
let maxCount = 0 ;   // bach nekhezno akbar count l9inah 7ta daba f debut mazal machefna ta count alors 0 w 0 7itach ay count ykon 1 2 3 w kolhom kbar men 0 

for (let key in result ) {   // dernaha 7it result object machi array f array kansete3mlo for normal 7it 3ndna index 0 1 2 3 walakin f object 3ndna keys   1:2 2:1 3:1 4:1 ida bghina ndozo 3la 1 2 3 4 hado homa keys 
 // in hya doz 3la jami3 keys li kaynin dakhil result 
 // 1 dor key = 1   2 dor key = 2   3 dora key = 3    4 dora key = 4 
 
 // ndozo 3la keys dyal object 
 
// for (let key in result ) key hya user id 1 2 3 4 w result hya che7al men mra m3awed user id 1 m3awed 2 fois y3ni result hya 2 1 1 1  1:2 2:1 3:1 4:1 

// let result = {1:2 , 2:1 , 3:1 , 4:1}
// result[key] f dora 1 hya key = 1 alrs result[1] w natija hya 2 
// dora 2 key = 2 result [2] natija 1
// dora 3 key = 3 result[3] natija hya 1 
//  dora 4 key = 4 result[4] natija hya 1 
// result[key] hewa 2 1 1 1 
// w key hewa       1 2 3 4 
// user id = 1 2 3 4  
// count   = 2 1 1 1
 
 if (result [key] > maxCount) {   // if bach n9arno  dora 1 key = 1  result[key] hya result [1]  w natija hya 2 y3ni if (2>0) true 
 // hna kanswelo wach count dyal had user kber men akbar count li 3ndi 
 // wach l9ina count akbar 
        maxCount = result [key] ;    // dernaha 7it l9ina count akbar alrs nbedlo maxcount li kant flwel 0 tereje3 daba 2 7it l9ina f          result[1]=2 alrs maxCount= 2 y3ndi daba akbar count l9ina 7ta daba hewa 2
        // khezen akbar count 
        maxUserId = key ;      // dernaha 7it machi ghir count li mohim 7ta user li 3ndo had count mohim 
        // key = 1 hewa result[1]=2 alrs maxUserId = key hya maxUserId = 1 
        // user li 3ndo akbar count 7ta daba hewa user 1 
        // khezen user dyal had count 
    }
}
console.log(maxUserId);   // 7it f question metlob tkherej user id li 3ndo akbar annoncement li m3awedlo user id bezaf hewa li tkherjo ma9alch kherej count 


// wach had count kber men count li 3ndi ida yes bdel maxcount w 7fed w khezen user id dyalo ida la khlih kif rah 

// key hewa user id w result[key]  hya count dyal user 












const announcements = [
  { id: 1, title: "Phone lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 2, messages_count: 3, year: 2024 },
  { id: 2, title: "Bag found", type: "found", status: "resolved", city: "Oujda", user_id: 2, reports_count: 0, messages_count: 1, year: 2023 },
  { id: 3, title: "Keys lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 4, messages_count: 2, year: 2025 },
  { id: 4, title: "Watch found", type: "found", status: "active", city: "Rabat", user_id: 4, reports_count: 1, messages_count: 0, year: 2026 },
  { id: 5, title: "Card lost", type: "lost", status: "resolved", city: "Casablanca", user_id: 3, reports_count: 3, messages_count: 5, year: 2022 }
];


let result = {};

for (let i = 0 ; i < announcements.length ; i++)  {
    let annonc = announcements[i];
    let key = annonc.user_id ;
    
    if (result[key] === undefined) {
        result[key] = 1 ;
    } else {
        result[key]++;
    }
}

let maxUserId = null ; // bach ne3erfo user id li 3ndo akbar count f debut mazal ma3rfnach dakchi 3lch derna null mazal ma3ndich user 
let maxCount = 0 ;   // bach nekhezno akbar count l9inah 7ta daba f debut mazal machefna ta count alors 0 w 0 7itach ay count ykon 1 2 3 w kolhom kbar men 0 

for (let key in result ) {   // dernaha 7it result object machi array f array kansete3mlo for normal 7it 3ndna index 0 1 2 3 walakin f object 3ndna keys   1:2 2:1 3:1 4:1 ida bghina ndozo 3la 1 2 3 4 hado homa keys 
 // in hya doz 3la jami3 keys li kaynin dakhil result 
 // 1 dor key = 1   2 dor key = 2   3 dora key = 3    4 dora key = 4 
 
 // ndozo 3la keys dyal object 
 
// for (let key in result ) key hya user id 1 2 3 4 w result hya che7al men mra m3awed user id 1 m3awed 2 fois y3ni result hya 2 1 1 1  1:2 2:1 3:1 4:1 

// let result = {1:2 , 2:1 , 3:1 , 4:1}
// result[key] f dora 1 hya key = 1 alrs result[1] w natija hya 2 
// dora 2 key = 2 result [2] natija 1
// dora 3 key = 3 result[3] natija hya 1 
//  dora 4 key = 4 result[4] natija hya 1 
// result[key] hewa 2 1 1 1 
// w key hewa       1 2 3 4 
// user id = 1 2 3 4  
// count   = 2 1 1 1
 
 if (result [key] > maxCount) {   // if bach n9arno  dora 1 key = 1  result[key] hya result [1]  w natija hya 2 y3ni if (2>0) true 
 // hna kanswelo wach count dyal had user kber men akbar count li 3ndi 
 // wach l9ina count akbar 
        maxCount = result [key] ;    // dernaha 7it l9ina count akbar alrs nbedlo maxcount li kant flwel 0 tereje3 daba 2 7it l9ina f          result[1]=2 alrs maxCount= 2 y3ndi daba akbar count l9ina 7ta daba hewa 2
        // khezen akbar count 
        maxUserId = key ;      // dernaha 7it machi ghir count li mohim 7ta user li 3ndo had count mohim 
        // key = 1 hewa result[1]=2 alrs maxUserId = key hya maxUserId = 1 
        // user li 3ndo akbar count 7ta daba hewa user 1 
        // khezen user dyal had count 
    }
}
console.log(maxUserId);   // 7it f question metlob tkherej user id li 3ndo akbar annoncement li m3awedlo user id bezaf hewa li tkherjo ma9alch kherej count 


// wach had count kber men count li 3ndi ida yes bdel maxcount w 7fed w khezen user id dyalo ida la khlih kif rah 

// key hewa user id w result[key]  hya count dyal user 











// autre exercice 
//1
const properties = [
  { id: 1, title: "Villa Sunset", city: "Marrakech", price: 1200, rating: 4.8, hasPool: true },
  { id: 2, title: "Riad Medina", city: "Fes", price: 800, rating: 4.5, hasPool: false },
  { id: 3, title: "Ocean View Apartment", city: "Agadir", price: 950, rating: 4.7, hasPool: false },
  { id: 4, title: "Luxury Villa", city: "Casablanca", price: 2000, rating: 4.9, hasPool: true },
  { id: 5, title: "Budget Room", city: "Rabat", price: 400, rating: 4.0, hasPool: false },
  { id: 6, title: "Beach House", city: "Essaouira", price: 1100, rating: 4.6, hasPool: true }
];

let min = properties[0];

for (let i = 0 ; i < properties.length ; i++) {
    
    let pro = properties [i] ;
    
    if (pro.price < min.price ) {
        min = pro ;
    }
    
}
console.log(min.title);



//2
const announcements = [
  { id: 1, title: "Phone lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 2, messages_count: 3, year: 2024 },
  { id: 2, title: "Bag found", type: "found", status: "resolved", city: "Oujda", user_id: 2, reports_count: 0, messages_count: 1, year: 2023 },
  { id: 3, title: "Keys lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 4, messages_count: 2, year: 2025 },
  { id: 4, title: "Watch found", type: "found", status: "active", city: "Rabat", user_id: 4, reports_count: 1, messages_count: 0, year: 2026 },
  { id: 5, title: "Card lost", type: "lost", status: "resolved", city: "Casablanca", user_id: 3, reports_count: 3, messages_count: 5, year: 2022 }
];


let total = 0 ;

for (let i = 0 ; i < announcements.length ; i++)  {
    let annonc = announcements [i];
    
    if (annonc.status === "active") {
        total = total + annonc.reports_count ;
    }
}
console.log(total);

//3
const announcements = [
  { id: 1, title: "Phone lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 2, messages_count: 3, year: 2024 },
  { id: 2, title: "Bag found", type: "found", status: "resolved", city: "Oujda", user_id: 2, reports_count: 0, messages_count: 1, year: 2023 },
  { id: 3, title: "Keys lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 4, messages_count: 2, year: 2025 },
  { id: 4, title: "Watch found", type: "found", status: "active", city: "Rabat", user_id: 4, reports_count: 1, messages_count: 0, year: 2026 },
  { id: 5, title: "Card lost", type: "lost", status: "resolved", city: "Casablanca", user_id: 3, reports_count: 3, messages_count: 5, year: 2022 }
];


let total = 0 ;
let count = 0 ;

for (let i = 0 ; i < announcements.length ; i++) {
    let annonc = announcements[i];
    
    if (annonc.year >= 2024) {
        total = total + annonc.reports_count ;
        count ++ ;
    }
}
avg = total / count ;


console.log(avg);



//3awed 40
//41 


const announcements = [
  { id: 1, title: "Phone lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 2, messages_count: 3, year: 2024 },
  { id: 2, title: "Bag found", type: "found", status: "resolved", city: "Oujda", user_id: 2, reports_count: 0, messages_count: 1, year: 2023 },
  { id: 3, title: "Keys lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 4, messages_count: 2, year: 2025 },
  { id: 4, title: "Watch found", type: "found", status: "active", city: "Rabat", user_id: 4, reports_count: 1, messages_count: 0, year: 2026 },
  { id: 5, title: "Card lost", type: "lost", status: "resolved", city: "Casablanca", user_id: 3, reports_count: 3, messages_count: 5, year: 2022 }
];



let result = [] ;

for (let i = 0 ; i < announcements.length ; i++){
    let annonc = announcements[i] ;
    
    if (annonc.reports_count > 2) {
        result.push(annonc);
    }
}
console.log(result);


//42

const announcements = [
  { id: 1, title: "Phone lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 2, messages_count: 3, year: 2024 },
  { id: 2, title: "Bag found", type: "found", status: "resolved", city: "Oujda", user_id: 2, reports_count: 0, messages_count: 1, year: 2023 },
  { id: 3, title: "Keys lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 4, messages_count: 2, year: 2025 },
  { id: 4, title: "Watch found", type: "found", status: "active", city: "Rabat", user_id: 4, reports_count: 1, messages_count: 0, year: 2026 },
  { id: 5, title: "Card lost", type: "lost", status: "resolved", city: "Casablanca", user_id: 3, reports_count: 3, messages_count: 5, year: 2022 }
];



let result = [] ;

for (let i = 0 ; i < announcements.length ; i++){
    let annonc = announcements[i] ;
    
    if (annonc.reports_count === 0) {
        result.push(annonc);
    }
}
console.log(result);


// 43
const announcements = [
  { id: 1, title: "Phone lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 2, messages_count: 3, year: 2024 },
  { id: 2, title: "Bag found", type: "found", status: "resolved", city: "Oujda", user_id: 2, reports_count: 0, messages_count: 1, year: 2023 },
  { id: 3, title: "Keys lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 4, messages_count: 2, year: 2025 },
  { id: 4, title: "Watch found", type: "found", status: "active", city: "Rabat", user_id: 4, reports_count: 1, messages_count: 0, year: 2026 },
  { id: 5, title: "Card lost", type: "lost", status: "resolved", city: "Casablanca", user_id: 3, reports_count: 3, messages_count: 5, year: 2022 }
];


for (let i = 0 ; i < announcements.length ; i++){
    let annonc = announcements[i] ; 
    
    if (annonc.id === 1) {
        annonc.status = "resolved" ;
    }
    
    console.log(annonc);
}
    

//44

const announcements = [
  { id: 1, title: "Phone lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 2, messages_count: 3, year: 2024 },
  { id: 2, title: "Bag found", type: "found", status: "resolved", city: "Oujda", user_id: 2, reports_count: 0, messages_count: 1, year: 2023 },
  { id: 3, title: "Keys lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 4, messages_count: 2, year: 2025 },
  { id: 4, title: "Watch found", type: "found", status: "active", city: "Rabat", user_id: 4, reports_count: 1, messages_count: 0, year: 2026 },
  { id: 5, title: "Card lost", type: "lost", status: "resolved", city: "Casablanca", user_id: 3, reports_count: 3, messages_count: 5, year: 2022 }
];


for (let i = 0 ; i < announcements.length ; i++){
    let annonc = announcements[i] ; 
    
 if (annonc.id === 3){
     annonc.messages_count+=1 ;  // or annonc.messages_count++ ; 
   // annonc.messages_count = annonc.messages_count + 2 ;
   // annonc.messages_count = annonc.messages_count + 1 ;
}
 console.log(annonc);
}
    


//45

const announcements = [
  { id: 1, title: "Phone lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 2, messages_count: 3, year: 2024 },
  { id: 2, title: "Bag found", type: "found", status: "resolved", city: "Oujda", user_id: 2, reports_count: 0, messages_count: 1, year: 2023 },
  { id: 3, title: "Keys lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 4, messages_count: 2, year: 2025 },
  { id: 4, title: "Watch found", type: "found", status: "active", city: "Rabat", user_id: 4, reports_count: 1, messages_count: 0, year: 2026 },
  { id: 5, title: "Card lost", type: "lost", status: "resolved", city: "Casablanca", user_id: 3, reports_count: 3, messages_count: 5, year: 2022 }
];

let result = [] ;

for (let i = 0 ; i < announcements.length ; i++){
    let annonc = announcements[i] ; 
    
    if (annonc.id != 5){
        result.push(annonc);
    }
}
console.log(result);
    






////////////////



const properties = [
  { id: 1, title: "Villa Sunset", city: "Marrakech", price: 1200, rating: 4.8, hasPool: true },
  { id: 2, title: "Riad Medina", city: "Fes", price: 800, rating: 4.5, hasPool: false },
  { id: 3, title: "Ocean View Apartment", city: "Agadir", price: 950, rating: 4.7, hasPool: false },
  { id: 4, title: "Luxury Villa", city: "Casablanca", price: 2000, rating: 4.9, hasPool: true },
  { id: 5, title: "Budget Room", city: "Rabat", price: 400, rating: 4.0, hasPool: false },
  { id: 6, title: "Beach House", city: "Essaouira", price: 1100, rating: 4.6, hasPool: true }
];

const users = [
  { id: 1, name: "Amine", role: "user", active: true },
  { id: 2, name: "Sara", role: "admin", active: true },
  { id: 3, name: "Yassine", role: "user", active: false },
  { id: 4, name: "Hajar", role: "user", active: true },
  { id: 5, name: "Omar", role: "user", active: false }
];

const announcements = [
  { id: 1, title: "Phone lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 2, messages_count: 3, year: 2024 },
  { id: 2, title: "Bag found", type: "found", status: "resolved", city: "Oujda", user_id: 2, reports_count: 0, messages_count: 1, year: 2023 },
  { id: 3, title: "Keys lost", type: "lost", status: "active", city: "Nador", user_id: 1, reports_count: 4, messages_count: 2, year: 2025 },
  { id: 4, title: "Watch found", type: "found", status: "active", city: "Rabat", user_id: 4, reports_count: 1, messages_count: 0, year: 2026 },
  { id: 5, title: "Card lost", type: "lost", status: "resolved", city: "Casablanca", user_id: 3, reports_count: 3, messages_count: 5, year: 2022 }
];

const messages = [
  { id: 1, sender_id: 1, receiver_id: 2, body: "Salam", is_read: false },
  { id: 2, sender_id: 2, receiver_id: 1, body: "Merci", is_read: true },
  { id: 3, sender_id: 3, receiver_id: 1, body: "Is this yours?", is_read: false },
  { id: 4, sender_id: 1, receiver_id: 4, body: "Hello", is_read: false },
  { id: 5, sender_id: 4, receiver_id: 1, body: "Ok", is_read: true }
];

const reports = [
  { id: 1, user: "Amine", status: "pending", reason: "fake" },
  { id: 2, user: "Sara", status: "reviewed", reason: "spam" },
  { id: 3, user: "Amine", status: "pending", reason: "wrong info" },
  { id: 4, user: "Yassine", status: "pending", reason: "fake" },
  { id: 5, user: "Amine", status: "reviewed", reason: "spam" }
];

//46



const users = [
  { id: 1, name: "Amine", role: "user", active: true },
  { id: 2, name: "Sara", role: "admin", active: true },
  { id: 3, name: "Yassine", role: "user", active: false },
  { id: 4, name: "Hajar", role: "user", active: true },
  { id: 5, name: "Omar", role: "user", active: false }
];


let index = -1 ;   //    ما لقيت والو  not foundf bdya m
 // f bdya mazal mal9ina ta user inactive , 7ita makanch chi array 3endo index -1 
for (let i = 0 ; i < users.length ; i++){
    let user = users[i] ; 
    
    if (user.active === false) {   // هذا هو أول واحد
        index = i ; //  7it i hewa index 7ali w dyal daba  b7al f dora lwla i = 0 f dora 2 i = 1 w fdora 3 i = 2 hadi hya li bghani w nwe9fo b break 
        break ;  // 7it question 9al awel user inactive machi kulchi
        // 3lach madernach index = user; 7it so2al matlbech object teleb index 
    }
}
console.log(index);







const users = [
  { id: 1, name: "Amine", role: "user", active: true },
  { id: 2, name: "Sara", role: "admin", active: true },
  { id: 3, name: "Yassine", role: "user", active: false },
  { id: 4, name: "Hajar", role: "user", active: true },
  { id: 5, name: "Omar", role: "user", active: false }
];


let index = -1 ;   //    ما لقيت والو  not foundf bdya m
 // f bdya mazal mal9ina ta user inactive , 7ita makanch chi array 3endo index -1 
for (let i = 0 ; i < users.length ; i++){
    let user = users[i] ; 
    
    if (user.active === false) {   // هذا هو أول واحد
        index = i ; //  7it i hewa index 7ali w dyal daba  b7al f dora lwla i = 0 f dora 2 i = 1 w fdora 3 i = 2 hadi hya li bghani w nwe9fo b break 
        break ;  // 7it question 9al awel user inactive machi kulchi
        // 3lach madernach index = user; 7it so2al matlbech object teleb index 
    }
}
console.log(index);

//47
const properties = [
  { id: 1, title: "Villa Sunset", city: "Marrakech", price: 1200, rating: 4.8, hasPool: true },
  { id: 2, title: "Riad Medina", city: "Fes", price: 800, rating: 4.5, hasPool: false },
  { id: 3, title: "Ocean View Apartment", city: "Agadir", price: 950, rating: 4.7, hasPool: false },
  { id: 4, title: "Luxury Villa", city: "Casablanca", price: 2000, rating: 4.9, hasPool: true },
  { id: 5, title: "Budget Room", city: "Rabat", price: 400, rating: 4.0, hasPool: false },
  { id: 6, title: "Beach House", city: "Essaouira", price: 1100, rating: 4.6, hasPool: true }
];

let index = -1 ;

for (let i = 0 ; i < properties.length ; i++){
    let pro = properties[i] ; 
    
    if (pro.price > 1500) {
        index = i ;
    }
}
console.log(index);


//48



const messages = [
  { id: 1, sender_id: 1, receiver_id: 2, body: "Salam", is_read: false },
  { id: 2, sender_id: 2, receiver_id: 1, body: "Merci", is_read: true },
  { id: 3, sender_id: 3, receiver_id: 1, body: "Is this yours?", is_read: false },
  { id: 4, sender_id: 1, receiver_id: 4, body: "Hello", is_read: false },
  { id: 5, sender_id: 4, receiver_id: 1, body: "Ok", is_read: true }
];


let result = [] ;

for (let i = 0 ; i < messages.length ; i++){
    let messi = messages[i] ; 
    
    if (messi.receiver_id === 1 && messi.is_read === false) {
        result.push(messi) ;
    }
}
console.log(result);


//49

const messages = [
  { id: 1, sender_id: 1, receiver_id: 2, body: "Salam", is_read: false },
  { id: 2, sender_id: 2, receiver_id: 1, body: "Merci", is_read: true },
  { id: 3, sender_id: 3, receiver_id: 1, body: "Is this yours?", is_read: false },
  { id: 4, sender_id: 1, receiver_id: 4, body: "Hello", is_read: false },
  { id: 5, sender_id: 4, receiver_id: 1, body: "Ok", is_read: true }
];


let count = 0 ;

for (let i = 0 ; i < messages.length ; i++){
    let messi = messages[i] ; 
    
    if (messi.sender_id === 1 ) {
        count++;
    }
}
console.log(count);


//50


const messages = [
  { id: 1, sender_id: 1, receiver_id: 2, body: "Salam", is_read: false },
  { id: 2, sender_id: 2, receiver_id: 1, body: "Merci", is_read: true },
  { id: 3, sender_id: 3, receiver_id: 1, body: "Is this yours?", is_read: false },
  { id: 4, sender_id: 1, receiver_id: 4, body: "Hello", is_read: false },
  { id: 5, sender_id: 4, receiver_id: 1, body: "Ok", is_read: true }
];


let result = {} ; // 7it bghina {key: count }     mazal ma7esebna ta sender

for (let i = 0 ; i < messages.length ; i++){
    let messi = messages[i] ; 
    let key = messi.sender_id ;
    if (result[key] === undefined ) {  //awel mra kanchof had sender
        result[key] = 1 ;
    }else {
        result[key]++;
    }
}
console.log(result);

// dora 1 messi.sender_id = 1 alrs key = 1



//51

const messages = [
  { id: 1, sender_id: 1, receiver_id: 2, body: "Salam", is_read: false },
  { id: 2, sender_id: 2, receiver_id: 1, body: "Merci", is_read: true },
  { id: 3, sender_id: 3, receiver_id: 1, body: "Is this yours?", is_read: false },
  { id: 4, sender_id: 1, receiver_id: 4, body: "Hello", is_read: false },
  { id: 5, sender_id: 4, receiver_id: 1, body: "Ok", is_read: true }
];


let result = {} ; // 7it bghina {key: count }     mazal ma7esebna ta sender

for (let i = 0 ; i < messages.length ; i++){
    let messi = messages[i] ; 
    let key = messi.receiver_id ;
    if (result[key] === undefined ) {  //awel mra kanchof had sender
        result[key] = 1 ;
    }else {
        result[key]++;
    }
}
console.log(result);

// dora 1 messi.sender_id = 1 alrs key = 1



//52

const messages = [
  { id: 1, sender_id: 1, receiver_id: 2, body: "Salam", is_read: false },
  { id: 2, sender_id: 2, receiver_id: 1, body: "Merci", is_read: true },
  { id: 3, sender_id: 3, receiver_id: 1, body: "Is this yours?", is_read: false },
  { id: 4, sender_id: 1, receiver_id: 4, body: "Hello", is_read: false },
  { id: 5, sender_id: 4, receiver_id: 1, body: "Ok", is_read: true }
];




for (let i = 0 ; i < messages.length ; i++){
    let messi = messages[i] ; 
    
    if (messi.receiver_id === 1) {
        messi.is_read = true ;
    }
    console.log(messi) ;
}


//53

const reports = [
  { id: 1, user: "Amine", status: "pending", reason: "fake" },
  { id: 2, user: "Sara", status: "reviewed", reason: "spam" },
  { id: 3, user: "Amine", status: "pending", reason: "wrong info" },
  { id: 4, user: "Yassine", status: "pending", reason: "fake" },
  { id: 5, user: "Amine", status: "reviewed", reason: "spam" }
];



let result = [] ;

for (let i = 0 ; i < reports.length ; i++){
    let repo = reports[i] ; 
    
    if (repo.status === "pending") {
        result.push(repo) ;
    }
}

console.log(result) ;


//54


const reports = [
  { id: 1, user: "Amine", status: "pending", reason: "fake" },
  { id: 2, user: "Sara", status: "reviewed", reason: "spam" },
  { id: 3, user: "Amine", status: "pending", reason: "wrong info" },
  { id: 4, user: "Yassine", status: "pending", reason: "fake" },
  { id: 5, user: "Amine", status: "reviewed", reason: "spam" }
];



let count = 0 ;

for (let i = 0 ; i < reports.length ; i++){
    let repo = reports[i] ; 
    
    if (repo.status === "pending") {
        count++ ;
    }
}

console.log(count) ;


//55

const reports = [
  { id: 1, user: "Amine", status: "pending", reason: "fake" },
  { id: 2, user: "Sara", status: "reviewed", reason: "spam" },
  { id: 3, user: "Amine", status: "pending", reason: "wrong info" },
  { id: 4, user: "Yassine", status: "pending", reason: "fake" },
  { id: 5, user: "Amine", status: "reviewed", reason: "spam" }
];



let result = {} ; //3lach kandiro f group count object {} machi chi 7aja khera

for (let i = 0 ; i < reports.length ; i++){
    let repo = reports[i] ; 
    let key = repo.user ;
    
    if (result[key] === undefined) {
        result[key] = 1 ;
    } else {
        result[key] ++ ;
    }
}

console.log(result) ;


//56

const reports = [
  { id: 1, user: "Amine", status: "pending", reason: "fake" },
  { id: 2, user: "Sara", status: "reviewed", reason: "spam" },
  { id: 3, user: "Amine", status: "pending", reason: "wrong info" },
  { id: 4, user: "Yassine", status: "pending", reason: "fake" },
  { id: 5, user: "Amine", status: "reviewed", reason: "spam" }
];



let result = {} ; //3lach kandiro f group count object {} machi chi 7aja khera

for (let i = 0 ; i < reports.length ; i++){
    let repo = reports[i] ; 
    let key = repo.status ;
    
    if (result[key] === undefined) {
        result[key] = 1 ;
    } else {
        result[key] ++ ;
    }
}

console.log(result) ;


//57


const reports = [
  { id: 1, user: "Amine", status: "pending", reason: "fake" },
  { id: 2, user: "Sara", status: "reviewed", reason: "spam" },
  { id: 3, user: "Amine", status: "pending", reason: "wrong info" },
  { id: 4, user: "Yassine", status: "pending", reason: "fake" },
  { id: 5, user: "Amine", status: "reviewed", reason: "spam" }
];



let result = {} ; //3lach kandiro f group count object {} machi chi 7aja khera

for (let i = 0 ; i < reports.length ; i++){
    let repo = reports[i] ; 
    let key = repo.user ;
    
    if (result[key] === undefined) {
        result[key] = 1 ;
    } else {
        result[key] ++ ;
    }
}

let maxUser = null ;
let maxCount = [0] ;
for (let key in result) {
    if(result[key] > maxCount) {
        maxCount = result[key] ;
        maxUser = key ;
    }
}

console.log(maxUser) ;




//58

const reports = [
  { id: 1, user: "Amine", status: "pending", reason: "fake" },
  { id: 2, user: "Sara", status: "reviewed", reason: "spam" },
  { id: 3, user: "Amine", status: "pending", reason: "wrong info" },
  { id: 4, user: "Yassine", status: "pending", reason: "fake" },
  { id: 5, user: "Amine", status: "reviewed", reason: "spam" }
];



let count = 0 ; 

for (let i = 0 ; i < reports.length ; i++){
    let repo = reports[i] ; 
    
    if (repo.reason === "fake") {
        count ++ ;
    }
    
}
console.log(count);


//59

const reports = [
  { id: 1, user: "Amine", status: "pending", reason: "fake" },
  { id: 2, user: "Sara", status: "reviewed", reason: "spam" },
  { id: 3, user: "Amine", status: "pending", reason: "wrong info" },
  { id: 4, user: "Yassine", status: "pending", reason: "fake" },
  { id: 5, user: "Amine", status: "reviewed", reason: "spam" }
];



let result = [] ; 

for (let i = 0 ; i < reports.length ; i++){
    let repo = reports[i] ; 
    
    if (repo.user === "Amine" && repo.status === "pending" ) {
        result.push(repo);
    }
    
}
console.log(result);


//60

const reports = [
  { id: 1, user: "Amine", status: "pending", reason: "fake" },
  { id: 2, user: "Sara", status: "reviewed", reason: "spam" },
  { id: 3, user: "Amine", status: "pending", reason: "wrong info" },
  { id: 4, user: "Yassine", status: "pending", reason: "fake" },
  { id: 5, user: "Amine", status: "reviewed", reason: "spam" }
];



let pending = [] ; 
let reviewed = [] ;

for (let i = 0 ; i < reports.length ; i++){
    let repo = reports[i] ; 
    
    if (repo.status === "pending") {
        pending.push(repo);
    } 
    else {
        reviewed.push(repo) ;
    }
}
console.log("pending :" , pending ,"reviewed :" , reviewed) ;



//61

const properties = [
  { id: 1, title: "Villa Sunset", city: "Marrakech", price: 1200, rating: 4.8, hasPool: true },
  { id: 2, title: "Riad Medina", city: "Fes", price: 800, rating: 4.5, hasPool: false },
  { id: 3, title: "Ocean View Apartment", city: "Agadir", price: 950, rating: 4.7, hasPool: false },
  { id: 4, title: "Luxury Villa", city: "Casablanca", price: 2000, rating: 4.9, hasPool: true },
  { id: 5, title: "Budget Room", city: "Rabat", price: 400, rating: 4.0, hasPool: false },
  { id: 6, title: "Beach House", city: "Essaouira", price: 1100, rating: 4.6, hasPool: true }
];


let result = {} ;

for (let i = 0 ; i < properties.length ; i++) {
    let pro = properties[i] ;
    let key = pro.city;
    if (result[key] === undefined){
        result[key] = 1;
    } else {
        result[key]++;
    }
}
//console.log(result);

let maxCity = null ;
let maxCount = 0 ;


for (let key in result) {
    if(result[key] > maxCount) {
        maxCount = result[key] ;
        maxCity = key ;
    }
}
console.log(maxCity);


//62


const properties = [
  { id: 1, title: "Villa Sunset", city: "Marrakech", price: 1200, rating: 4.8, hasPool: true },
  { id: 2, title: "Riad Medina", city: "Fes", price: 800, rating: 4.5, hasPool: false },
  { id: 3, title: "Ocean View Apartment", city: "Agadir", price: 950, rating: 4.7, hasPool: false },
  { id: 4, title: "Luxury Villa", city: "Casablanca", price: 2000, rating: 4.9, hasPool: true },
  { id: 5, title: "Budget Room", city: "Rabat", price: 400, rating: 4.0, hasPool: false },
  { id: 6, title: "Beach House", city: "Essaouira", price: 1100, rating: 4.6, hasPool: true }
];


let result = {} ;  // create grp  kanwejdo snade9 kul city 

for (let i = 0 ; i < properties.length ; i++) {   // grp
    let pro = properties[i] ;
    let key = pro.city;  // kane7edo city 7aliya 
    if (result[key] === undefined){  //create city ila makantch , awel mera nchofo city newejdoh 
        result[key] = { total: 0, count: 0 };  //grp city 
    
    }
    // tajmi3   kul mra nzido price w nzido 3adad 
    // smo kaye9esdo b grp total et group count 
    result[key].total = result[key].total + pro.price ;
        result[key].count++ ;   
}
//console.log(result);

// خرج المدينة اللي عندها أعلى average price
//average = total price / number of properties
// نلقاو المدينة اللي عندها أكبر average


// let total = 0 ;
// let count = 0 ;
// for (let i = 0 ; i < properties.length ; i++) {
//     let pro = properties[i] ;
//     let key = pro.city;
    
//     if (pro.price) {
//         result[key].total = result[key].total + pro.price ;
//         result[key].count++ ;
//     }
//     avg = total / count ;

// }

let maxCity = null ;
let maxAverage = 0 ;


for (let key in result) {
    let avg = result[key].total / result[key].count ;  // calcul average
    if(avg > maxAverage) {  // nkhtar lkbir , kane9elbo 3la 2akbar average 
        maxAverage = avg ;
        maxCity = key ;
    }
}
console.log(maxCity);

















const properties = [
  { id: 1, title: "Villa Sunset", city: "Marrakech", price: 1200, rating: 4.8, hasPool: true },
  { id: 2, title: "Riad Medina", city: "Fes", price: 800, rating: 4.5, hasPool: false },
  { id: 3, title: "Ocean View Apartment", city: "Agadir", price: 950, rating: 4.7, hasPool: false },
  { id: 4, title: "Luxury Villa", city: "Casablanca", price: 2000, rating: 4.9, hasPool: true },
  { id: 5, title: "Budget Room", city: "Rabat", price: 400, rating: 4.0, hasPool: false },
  { id: 6, title: "Beach House", city: "Essaouira", price: 1100, rating: 4.6, hasPool: true }
];


let result = {} ;  // create grp  kanwejdo snade9 kul city 

for (let i = 0 ; i < properties.length ; i++) {   // grp
    let pro = properties[i] ;
    let key = pro.city;  // kane7edo city 7aliya 
    if (result[key] === undefined){  //create city ila makantch , awel mera nchofo city newejdoh 
        result[key] = { total: 0, count: 0 };  //grp city 
    
    }
    // tajmi3   kul mra nzido price w nzido 3adad 
    // smo kaye9esdo b grp total et group count 
    result[key].total = result[key].total + pro.price ;
        result[key].count++ ;   
}
//console.log(result);

// خرج المدينة اللي عندها أعلى average price
//average = total price / number of properties
// نلقاو المدينة اللي عندها أكبر average


// let total = 0 ;
// let count = 0 ;
// for (let i = 0 ; i < properties.length ; i++) {
//     let pro = properties[i] ;
//     let key = pro.city;
    
//     if (pro.price) {
//         result[key].total = result[key].total + pro.price ;
//         result[key].count++ ;
//     }
//     avg = total / count ;

// }

let maxCity = null ;
let maxAverage = 0 ;


for (let key in result) {
    let avg = result[key].total / result[key].count ;  // calcul average
    if(avg > maxAverage) {  // nkhtar lkbir , kane9elbo 3la 2akbar average 
        maxAverage = avg ;
        maxCity = key ;
    }
}
console.log(maxCity);

















const properties = [
  { id: 1, title: "Villa Sunset", city: "Marrakech", price: 1200, rating: 4.8, hasPool: true },
  { id: 2, title: "Riad Medina", city: "Fes", price: 800, rating: 4.5, hasPool: false },
  { id: 3, title: "Ocean View Apartment", city: "Agadir", price: 950, rating: 4.7, hasPool: false },
  { id: 4, title: "Luxury Villa", city: "Casablanca", price: 2000, rating: 4.9, hasPool: true },
  { id: 5, title: "Budget Room", city: "Rabat", price: 400, rating: 4.0, hasPool: false },
  { id: 6, title: "Beach House", city: "Essaouira", price: 1100, rating: 4.6, hasPool: true }
];


let result = {} ;  

for (let i = 0 ; i < properties.length ; i++) {   
    let pro = properties[i] ;
    let key = pro.city;   
    if (result[key] === undefined){  
        result[key] = { total: 0, count: 0 }; 
    
    }
   
   
    result[key].total = result[key].total + pro.price ;
        result[key].count++ ;   
}




let maxCity = null ;
let maxAverage = 0 ;


for (let key in result) {
    let avg = result[key].total / result[key].count ;  
    if(avg > maxAverage) {  
        maxAverage = avg ;
        maxCity = key ;
    }
}
console.log(maxCity);

















const properties = [
  { id: 1, title: "Villa Sunset", city: "Marrakech", price: 1200, rating: 4.8, hasPool: true },
  { id: 2, title: "Riad Medina", city: "Fes", price: 800, rating: 4.5, hasPool: false },
  { id: 3, title: "Ocean View Apartment", city: "Agadir", price: 950, rating: 4.7, hasPool: false },
  { id: 4, title: "Luxury Villa", city: "Casablanca", price: 2000, rating: 4.9, hasPool: true },
  { id: 5, title: "Budget Room", city: "Rabat", price: 400, rating: 4.0, hasPool: false },
  { id: 6, title: "Beach House", city: "Essaouira", price: 1100, rating: 4.6, hasPool: true }
];


let result = {} ;  // create grp w create sanade9 lkul city 

for (let i = 0 ; i < properties.length ; i++) {  // kanmchiw 3la property
    let pro = properties[i] ;
    let key = pro.city;   // ta7did city hadi hya sarot dyal tajmi3
    if (result[key] === undefined){    // create city ila makantch 
        result[key] = { total: 0, count: 0 };   //// create city ila makantch
        // awel mra nchuf city newejdoh 
    
    }
   
   
    result[key].total = result[key].total + pro.price ; // tajmi3  kanzido total dyal price 
        result[key].count++ ;   // number 3adad dyal properties
}




let maxCity = null ;
let maxAverage = 0 ;


for (let key in result) {   // calcul max + avg 
    let avg = result[key].total / result[key].count ;  // calcul avg lkul city
    if(avg > maxAverage) {  // nkhtaro kbir w n7tafedo b 2akbar avg 
        maxAverage = avg ;
        maxCity = key ;
    }
}
console.log(maxCity);



















const properties = [
  { id: 1, title: "Villa Sunset", city: "Marrakech", price: 1200, rating: 4.8, hasPool: true },
  { id: 2, title: "Riad Medina", city: "Fes", price: 800, rating: 4.5, hasPool: false },
  { id: 3, title: "Ocean View Apartment", city: "Agadir", price: 950, rating: 4.7, hasPool: false },
  { id: 4, title: "Luxury Villa", city: "Casablanca", price: 2000, rating: 4.9, hasPool: true },
  { id: 5, title: "Budget Room", city: "Rabat", price: 400, rating: 4.0, hasPool: false },
  { id: 6, title: "Beach House", city: "Essaouira", price: 1100, rating: 4.6, hasPool: true }
];


let result = {} ;  // create grp w create sanade9 lkul city 

for (let i = 0 ; i < properties.length ; i++) {  // kanmchiw 3la property
    let pro = properties[i] ;
    let key = pro.city;   // ta7did city hadi hya sarot dyal tajmi3
    if (result[key] === undefined){    // create city ila makantch 
        result[key] = { total: 0, count: 0 };   //// create city ila makantch
        // awel mra nchuf city newejdoh 
       
    }
   
   
    result[key].total = result[key].total + pro.price ; // tajmi3  kanzido total dyal price 
        result[key].count++ ;   // number 3adad dyal properties
}




let maxCity = null ;
let maxAverage = 0 ;


for (let key in result) {   // calcul max + avg 
    let avg = result[key].total / result[key].count ;  // calcul avg lkul city
    if(avg > maxAverage) {  // nkhtaro kbir w n7tafedo b 2akbar avg 
        maxAverage = avg ;
        maxCity = key ;
    }
}
console.log(maxCity);
//63


const properties = [
  { id: 1, title: "Villa Sunset", city: "Marrakech", price: 1200, rating: 4.8, hasPool: true },
  { id: 2, title: "Riad Medina", city: "Fes", price: 800, rating: 4.5, hasPool: false },
  { id: 3, title: "Ocean View Apartment", city: "Agadir", price: 950, rating: 4.7, hasPool: false },
  { id: 4, title: "Luxury Villa", city: "Casablanca", price: 2000, rating: 4.9, hasPool: true },
  { id: 5, title: "Budget Room", city: "Rabat", price: 400, rating: 4.0, hasPool: false },
  { id: 6, title: "Beach House", city: "Essaouira", price: 1100, rating: 4.6, hasPool: true }
];


let min = properties[0];  //3lch kandiro had ster   bach n9aren khes ykon 3ndi chi 7aja nbda biha kanbdaw b awel property li hya properties[0]; li hta id 1 title villa sunset marrakech

for (let i = 0 ; i < properties.length ; i++) {  
    let pro = properties[i] ;
 if (pro.price < min.price){     //if (current < min) { min = current; }        min.price = 1200 w apres kan9aren ba9i kamel m3a 1200
 // dora 1 i = 0   pro = properties[0]   price 1200 condition 1200 < 1200 false// dora 2 i = 1   pro = properties[1]   price 800 condition 800 < 1200 true  alrs min = pro; daba min.price = 800
 // dora 3 950 < 800 false
 // dora 4 2000 < 800 false 
 // dora 5 400 < 800 true alrs min = pro;  daba min.price = 400
 // dora 6 1100 < 400 false
 // fin min fih { id: 5,title: "Budget Room",city: "Rabat",price: 400,rating: 4.0,hasPool: false

     min = pro ;
 }
}

let result = {
    city:min.city,
    title:min.title,
    price:min.price
};

//console.log(min.city,min.title,min.price);
console.log(result);















const properties = [
  { id: 1, title: "Villa Sunset", city: "Marrakech", price: 1200, rating: 4.8, hasPool: true },
  { id: 2, title: "Riad Medina", city: "Fes", price: 800, rating: 4.5, hasPool: false },
  { id: 3, title: "Ocean View Apartment", city: "Agadir", price: 950, rating: 4.7, hasPool: false },
  { id: 4, title: "Luxury Villa", city: "Casablanca", price: 2000, rating: 4.9, hasPool: true },
  { id: 5, title: "Budget Room", city: "Rabat", price: 400, rating: 4.0, hasPool: false },
  { id: 6, title: "Beach House", city: "Essaouira", price: 1100, rating: 4.6, hasPool: true }
];


let min = properties[0];  //3lch kandiro had ster   bach n9aren khes ykon 3ndi chi 7aja nbda biha kanbdaw b awel property li hya properties[0]; li hta id 1 title villa sunset marrakech

for (let i = 0 ; i < properties.length ; i++) {  
    let pro = properties[i] ;
 if (pro.price < min.price){     //if (current < min) { min = current; }        min.price = 1200 w apres kan9aren ba9i kamel m3a 1200
 // dora 1 i = 0   pro = properties[0]   price 1200 condition 1200 < 1200 false// dora 2 i = 1   pro = properties[1]   price 800 condition 800 < 1200 true  alrs min = pro; daba min.price = 800
 // dora 3 950 < 800 false
 // dora 4 2000 < 800 false 
 // dora 5 400 < 800 true alrs min = pro;  daba min.price = 400
 // dora 6 1100 < 400 false
 // fin min fih { id: 5,title: "Budget Room",city: "Rabat",price: 400,rating: 4.0,hasPool: false
// arkhas property kamla 
// men had property khod ghir l7o9ol lemtloba 
     min = pro ;
 }
}

let result = {
    city:min.city,
    title:min.title,
    price:min.price
};

//console.log(min.city,min.title,min.price);
console.log(result);



//64



// 1 f exercice amine prof   
// Récupérer tous les nombres pairs


const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];



for (let i = 0 ; i < data.length ; i++) {
    const da = data [i] ;
    if (da % 2 === 0) {
        console.log(da) ;
    }
}

// 2 Récupérer tous les nombres impairs

const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];



for (let i = 0 ; i < data.length ; i++) {
    const da = data [i] ;
    if (da % 2 === 1) {
        console.log(da) ;
    }
}


//  3. Doubler chaque nombre du tableau


const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];



for (let i = 0 ; i < data.length ; i++) {
    const da = data [i] ;
   
        console.log(da*2) ;
   
}



//4   Trouver le plus grand nombre


const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];

let max = data[0] ;

for (let i = 0 ; i < data.length ; i++) {
    const da = data [i] ;
   
 if (da > max ) {
     max = da ;
 }
   
}
console.log (max) ;

//5  Trouver le plus petit nombre

const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];

let min = data[0] ;

for (let i = 0 ; i < data.length ; i++) {
    const da = data [i] ;
   
 if (da < min ) {
     min = da ;
 }
   
}
console.log (min) ;


//6   Calculer la somme du tableau


const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];

let total = 0 ;

for (let i = 0 ; i < data.length ; i++) {
    const da = data [i] ;
   
 total = total + da ;
}
console.log (total) ;

// 7 moyenne

const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];

let total = 0 ;
let count = 0 ;

for (let i = 0 ; i < data.length ; i++) {
    const da = data [i] ;
   
 total = total + da ;
 count ++ ;
}
let avg = total / count ;
console.log (avg) ;



// 8  Trouver un nombre donné (ex : 77)


const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];

let found = null ;

for (let i = 0 ; i < data.length ; i++) {
    const da = data [i] ;
   if (da === 77 ) {
       found = da ;
   }
}

console.log (found) ;



//9   Récupérer les nombres supérieurs à 20
const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];

let reslt = [] ;

for (let i = 0 ; i < data.length ; i++) {
    const da = data [i] ;
   if (da > 20 ) {
       reslt.push(da) ;
   }
}

console.log (reslt) ;


// 10  Vérifier si tous les nombres sont positifs

const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50 ];


let allPositive = true;
for (let i = 0 ; i < data.length ; i++) {
    const da = data [i] ;
      if (da < 0) {
          
         allPositive = false ;
      } 
}
 console.log (allPositive) ; 



//11  Vérifier si au moins un nombre est supérieur à 100

const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];


let found = false;
for (let i = 0 ; i < data.length ; i++) {
    const da = data [i] ;
      if (da > 100 ) {
       found = true ;
   }
}
 console.log (found) ;




//12 Compter combien de nombres sont > 50

const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];


let count = 0 ;
for (let i = 0 ; i < data.length ; i++) {
    const da = data [i] ;
   if (da > 50 ) {
     count ++   ;
   }
}
console.log (count) ; 







//1  1. Inverser le tableau  ne3ekes array lwel yji tali w tali yji lwel


const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];

// data.length = 20
// 19 > 20
// 3ndi 20 element w index tali hewa 19 7it f array index kanbdaw men 0
let result = [] ;

for (let i = 19 ; i >= 0 ; i--) {      
let num = data [i] ;

result.push(num) ;

}
console.log(result);


// 2  رتب الأرقام من الأصغر إلى الأكبر

const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];




for (let i = 0 ; i < data.length ; i++) {
   for (let j = 0 ; j < data.length ; j++) {
       if (data [i] < data [j] ) {
       
       let temp = data[i] ;
       data [i] = data[j] ;
       data [j] = temp ;
       }
   }
    
    
}
console.log(data) ;


//or

const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];




for (let i = 0 ; i < data.length ; i++) {
   for (let j = i+1 ; j < data.length ; j++) {
       if (data [i] > data [j] ) {
       
       let temp = data[i] ;
       data [i] = data[j] ;
       data [j] = temp ;
       }
   }
    
    
}
console.log(data) ;



// 3  rteb ar9am men akbar l asghar

// i kayemetel element 7ali dyal daba
// j kaymchi y9aren m3a ba9i 


const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];




for (let i = 0 ; i < data.length ; i++) {
   for (let j = 0 ; j < data.length ; j++) {
       if (data [i] > data [j] ) {
       
       let temp = data[i] ;
       data [i] = data[j] ;
       data [j] = temp ;
       }
   }
    
    
}
console.log(data) ;

//or 


const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];




for (let i = 0 ; i < data.length ; i++) {
   for (let j = i+1 ; j < data.length ; j++) {
       if (data [i] < data [j] ) {
       
       let temp = data[i] ;
       data [i] = data[j] ;
       data [j] = temp ;
       }
   }
    
    
}
console.log(data) ;


//4 t7wel num l string


const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];


let result = [] ;

for (let i = 0 ; i < data.length ; i++) {
  let num = data [i]; 
  
  
      result.push(String(num)) ;
  

}
console.log(result);


//5   (even index)  زوجي   index  خاصك تجيب غير الأرقام اللي كاينين فـ   

const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];


let result = [] ;

for (let i = 0 ; i < data.length ; i++) {
  let num = data [i]; 
  
  
if (i % 2 === 0) {
    result.push(num) ;
}
  

}
console.log(result);



//6   khes tl9a fin kayen num 28 dakhel array y3ni index dyalo 


const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];


let result = [] ;

for (let i = 0 ; i < data.length ; i++) {
  let num = data [i]; 
  
  
if (num === 28) {
    result.push(i) ;
}
  

}
console.log(result);

// 7  تخلي غير القيم الفريدة   w  array  خاصك تحيد الأرقام المكررة فـ 

const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];


let result = [] ;

for (let i = 0 ; i < data.length ; i++) {
  let num = data [i]; 
  
  
if (!result.includes(num)) {  // ! makaynch nzidoh   or machi mowjod nzidoh 
    result.push(num) ;
}
  

}
console.log(result);


//8 9esem zoji bo7dehom w ferdi bo7edhom

const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];


let zoji = [] ;
let ferdi = [] ;
for (let i = 0 ; i < data.length ; i++) {
  let num = data [i]; 
  
  
if (num % 2 === 0) {
    zoji.push(num) ;
}
else {
    ferdi.push(num) ;
}


}
console.log("zoji :",zoji, "ferdi :" , ferdi);


// 9  jib 5 element lwala men array 

const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];


let result = [] ;

for (let i = 0 ; i < 5 ; i++) {
  let num = data [i]; 
  
  

    result.push(num) ;

}
console.log(result) ;

//or

const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];


let result = [] ;

for (let i = 0 ; i < data.length ; i++) {
  let num = data [i]; 
  
  
if (i < 5) {
    result.push(num) ;
}
}
console.log(result) ;



//10  kherejli akhir 5 element 

const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];


let result = [] ;

for (let i = 15 ; i <= 19 ; i++) {
  let num = data [i]; 
  
  

    result.push(num) ;

}
console.log(result) ;

// data.length


// 11 kul num derbo f nefeso

const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];


let result = [] ;

for (let i = 0 ; i < data.length ; i++) {
  let num = data [i]; 
  
  
     num = num * num
    result.push(num) ;

}
console.log(result) ;

 
//12  Supprimer tous les éléments inférieurs à 10

const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];


let result = [] ;

for (let i = 0 ; i < data.length ; i++) {
  let num = data [i]; 
  
  
   if (num > 10) {
    result.push(num) ;
}
}
console.log(result) ;









// 1 advanced     dereb ga3 num f be3edhum   produits dereb chi f chi         ama somme tejeme3 chi m33a chi 

const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];


let total = 1 ;

for (let i = 0 ; i < data.length ; i++) {
  let num = data [i]; 
  
  
   total = total * num ;
}
console.log(total) ;


//2  médiane  tjib num li fweset array    element weset array 

const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];


for (let i = 0; i < data.length; i++) {
    for (let j = i + 1; j < data.length; j++) {
        if (data[i] > data[j]) {
            let temp = data[i];
            data[i] = data[j];
            data[j] = temp;
        }
    }
}

let n = data.length;
let median;

if (n % 2 === 1) {
    median = data[Math.floor(n / 2)];
} else {
    median = (data[n/2 - 1] + data[n/2]) / 2;
}

console.log(median);


//3  Générer un tableau cumulatif   Exemple : [1, 2, 3] → [1, 3, 6]

const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];


let result = [] ;
let sum = 0 ;
for (let i = 0 ; i < data.length ; i++) {
  let num = data [i]; 
  sum = sum + num ;
  
  result.push(sum) ;
}

console.log(result);


//4   7ayed num doublin w jib array mertba 


const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];


let result = [] ;
// hna7ayedet li mdouble
for (let i = 0 ; i < data.length ; i++) {
  let num = data [i]; 
  
  if (!result.includes(num)) {
      result.push(num);
  }
}

// hna retbethum 
for (let i = 0 ; i< result.length ; i++) {
    for (let j = i+1 ; j< result.length ; j++) {
        if (result [i] > result [j]){
            let temp = result[i] ;
            result [i] = result[j] ;
            result [j] = temp ;
        }
    }
}

console.log(result);


// 5  9sem array sgher men 50 w array akbar aw tosawi 50


const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];


let sgher50 = [] ;
let kber50 = [] ;
for (let i = 0 ; i < data.length ; i++) {
  let num = data [i]; 
  
 if (num < 50) {
     sgher50.push(num);
 } else {
     kber50.push(num);
 }
}
console.log("sgher50 :", sgher50 , "kber50 :", kber50);


//6  Trouver les 3 plus grands nombres


const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];

// trtib men kbir lsghir
let result = [] ;

for (let i = 0 ; i < data.length ; i++) {
  for (let j = i+1 ; j < data.length ; j++) {
      
      if (data[i] < data[j])  {
          let temp = data[i] ;
          data[i] = data[j] ;
          data[j] = temp ;
        }
  }
  
   
}

// top 3

for (let i = 0 ; i < 3 ; i++) {
    result.push(data[i]) ;
}
console.log(result);



// 7  Trouver les 3 plus petits nombres

const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];

// trtib men sghir lkbir
let result = [] ;

for (let i = 0 ; i < data.length ; i++) {
  for (let j = i+1 ; j < data.length ; j++) {
      
      if (data[i] > data[j])  {
          let temp = data[i] ;
          data[i] = data[j] ;
          data[j] = temp ;
        }
  }
  
   
}

// top 3

for (let i = 0 ; i < 3 ; i++) {
    result.push(data[i]) ;
}
console.log(result);


//8   dir even bo7do w dir odd bo7do w dir total w hadchi kamel f object 


const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];


let result = {
    even : [] ,
    odd : [] ,
    total : 0 } ;

for (let i = 0 ; i < data.length ; i++) {
     let num = data [i] ;
     
     if (num % 2 === 0) {
         result.even.push(num) ;
     } else {
         result.odd.push(num)
        
     }
      result.total = result.total + num ;
}
console.log(result);


//9  khes dereb num f index dyalo b7al 12*0 5*1 8*2


const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];

let result = [] ;

for (let i = 0 ; i < data.length ; i++) {
     let num = data [i] ;
     
 // num = num * i ;
    
    result.push(num*i);
   
}
console.log(result);


//or 

const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];

let result = [] ;

for (let i = 0 ; i < data.length ; i++) {
     let num = data [i] ;
     
  num = num * i ;
    
    result.push(num);
   
}
console.log(result);


//10  num li 9el men 10 f array yweli zero 0

const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];

let result = [] ;

for (let i = 0 ; i < data.length ; i++) {
     let num = data [i] ;
     
 if (num < 10 ) {
     result.push(num = 0);  // or   result.push(0);
 } else {
     result.push(num);
 }
    
    
   
}
console.log(result);


//11   ne9esm array f kul array ndir 4 element 

const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];

let result = [] ;
let group = [];
for (let i = 0 ; i < data.length ; i++) {
     let num = data [i] ;
     
     
     group.push(num);
 if  (group.length === 4) {
     
     result.push(group);
     
     group = [];
 }
    
}

if (group.length > 0 )  {
     result.push(group);
}
console.log(result);


//12  tkherej max min moyenne somme count


const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];




let count = 0 ;
let total = 0 ;
let max = data [0] ;
let min = data [0];

for (let i = 0 ; i < data.length ; i++) {
     let num = data [i] ;
     
     if (num < min ) {
         min = num ;
     }
     
     if (num > max )  {
         max = num ;
     }
     
     total = total + num ;
     count ++ ;
     
     
}
let avg = total / count ;

console.log("max",max, "min", min , "count" , count , "sum" , total , "average" , avg ) ;
     
     
/// autre exercice 


const products = [
  {
    id: 101,
    name: "Laptop",
    category: "Electronics",
    price: 1200,
    stock: 15,
    rating: 4.7,
    tags: ["tech", "portable"]
  },
  {
    id: 102,
    name: "Headphones",
    category: "Electronics",
    price: 180,
    stock: 40,
    rating: 4.4,
    tags: ["audio", "music"]
  },
  {
    id: 103,
    name: "Office Chair",
    category: "Furniture",
    price: 320,
    stock: 8,
    rating: 4.2,
    tags: ["comfort", "office"]
  },
  {
    id: 104,
    name: "Coffee Maker",
    category: "Home Appliances",
    price: 95,
    stock: 25,
    rating: 4.1,
    tags: ["kitchen", "coffee"]
  },
  {
    id: 105,
    name: "Smartphone",
    category: "Electronics",
    price: 950,
    stock: 18,
    rating: 4.8,
    tags: ["mobile", "tech"]
  },
  {
    id: 106,
    name: "Backpack",
    category: "Accessories",
    price: 60,
    stock: 50,
    rating: 4.3,
    tags: ["travel", "school"]
  },
  {
    id: 107,
    name: "Gaming Mouse",
    category: "Electronics",
    price: 75,
    stock: 35,
    rating: 4.6,
    tags: ["gaming", "computer"]
  },
  {
    id: 108,
    name: "Desk Lamp",
    category: "Furniture",
    price: 45,
    stock: 22,
    rating: 4.0,
    tags: ["light", "office"]
  }
];
//galia 3tini chak categorie ou mch7al mra t3awdat



let result = {} ;
for (let i = 0 ; i < products.length ; i++ ) {
    let pro = products [i] ;
    let key = pro.category ;
    
    if (result[key] === undefined) {
        result[key] = 1 ;
    } else {
        result[key] ++ ;
    }
}



// jib category li fiha bezaf dyal product
let maxCount = 0;
let maxCategory = "";

for (let key in result) {
    if (result[key] > maxCount) {
        maxCount = result[key];
        maxCategory = key;
    }
}


console.log(maxCategory);
console.log(maxCount);



// autre exercice 


const products = [
  {
    id: 101,
    name: "Laptop",
    category: "Electronics",
    price: 1200,
    stock: 15,
    rating: 4.7,
    tags: ["tech", "portable"]
  },
  {
    id: 102,
    name: "Headphones",
    category: "Electronics",
    price: 180,
    stock: 40,
    rating: 4.4,
    tags: ["audio", "music"]
  },
  {
    id: 103,
    name: "Office Chair",
    category: "Furniture",
    price: 320,
    stock: 8,
    rating: 4.2,
    tags: ["comfort", "office"]
  },
  {
    id: 104,
    name: "Coffee Maker",
    category: "Home Appliances",
    price: 95,
    stock: 25,
    rating: 4.1,
    tags: ["kitchen", "coffee"]
  },
  {
    id: 105,
    name: "Smartphone",
    category: "Electronics",
    price: 950,
    stock: 18,
    rating: 4.8,
    tags: ["mobile", "tech"]
  },
  {
    id: 106,
    name: "Backpack",
    category: "Accessories",
    price: 60,
    stock: 50,
    rating: 4.3,
    tags: ["travel", "school"]
  },
  {
    id: 107,
    name: "Gaming Mouse",
    category: "Electronics",
    price: 75,
    stock: 35,
    rating: 4.6,
    tags: ["gaming", "computer"]
  },
  {
    id: 108,
    name: "Desk Lamp",
    category: "Furniture",
    price: 45,
    stock: 22,
    rating: 4.0,
    tags: ["light", "office"]
  }
];
//galia 3tini chak categorie ou mch7al mra t3awdat
//moraha creeli array jdid fih gha les categorie mam3awdinx


let count = {} ;
for (let i = 0 ; i < products.length ; i++ ) {
    let pro = products [i] ;
    let key = pro.category ;
    
    if (count[key] === undefined) {
        count[key] = 1 ;
    } else {
        count[key] ++ ;
    }
}






let result = [] ;


for (let key in count) {   // smo katmetel hna key w result 
    if (count[key] === 1){
        result.push(key) ; // hna smo katmetel result w key 
    } 
}




console.log(result) ;










//////////////



const products = [
  {
    id: 101,
    name: "Laptop",
    category: "Electronics",
    price: 1200,
    stock: 15,
    rating: 4.7,
    tags: ["tech", "portable"]
  },
  {
    id: 102,
    name: "Headphones",
    category: "Electronics",
    price: 180,
    stock: 40,
    rating: 4.4,
    tags: ["audio", "music"]
  },
  {
    id: 103,
    name: "Office Chair",
    category: "Furniture",
    price: 320,
    stock: 8,
    rating: 4.2,
    tags: ["comfort", "office"]
  },
  {
    id: 104,
    name: "Coffee Maker",
    category: "Home Appliances",
    price: 95,
    stock: 25,
    rating: 4.1,
    tags: ["kitchen", "coffee"]
  },
  {
    id: 105,
    name: "Smartphone",
    category: "Electronics",
    price: 950,
    stock: 18,
    rating: 4.8,
    tags: ["mobile", "tech"]
  },
  {
    id: 106,
    name: "Backpack",
    category: "Accessories",
    price: 60,
    stock: 50,
    rating: 4.3,
    tags: ["travel", "school"]
  },
  {
    id: 107,
    name: "Gaming Mouse",
    category: "Electronics",
    price: 75,
    stock: 35,
    rating: 4.6,
    tags: ["gaming", "computer"]
  },
  {
    id: 108,
    name: "Desk Lamp",
    category: "Furniture",
    price: 45,
    stock: 22,
    rating: 4.0,
    tags: ["light", "office"]
  }
];
//galia 3tini chak categorie ou mch7al mra t3awdat
//moraha creeli array jdid fih gha les categorie mam3awdinx


let count = {} ;  // derna object ykon fih key w value 
for (let i = 0 ; i < products.length ; i++ ) {
    let pro = products [i] ; // 7aliya
    let key = pro.category ;
    
    if (count[key] === undefined) { // 
        count[key] = 1 ; //count object khawya {} khawya w kandiro fiha key array li deja dayrin f key category   key hya smya categorie
    } else {
        count[key] ++ ; //
    }
}






 let result = [] ;


for (let key in count) {   // smo katmetel hna key w result 
    if (count[key] === 1){ //
        result.push(key) ; // hna smo katmetel result w key 
     } 
 }




console.log(result) ;







/// beginners array of object 
// 1  Récupérer la liste des noms


const users = [
  { id: 1, name: "Kamal", age: 22, city: "Marrakech", score: 45 },
  { id: 2, name: "Sami", age: 30, city: "Rabat", score: 72 },
  { id: 3, name: "Issam", age: 28, city: "Marrakech", score: 60 },
  { id: 4, name: "Oualid", age: 19, city: "Agadir", score: 33 },
  { id: 5, name: "Hassan", age: 33, city: "Casablanca", score: 80 },
  { id: 6, name: "Farah", age: 25, city: "Marrakech", score: 50 },
  { id: 7, name: "Salma", age: 40, city: "Rabat", score: 90 },
  { id: 8, name: "Hanae", age: 21, city: "Marrakech", score: 41 },
  { id: 9, name: "Ibrahim", age: 27, city: "Casablanca", score: 55 },
  { id: 10, name: "Jade", age: 24, city: "Agadir", score: 48 }
];




for (let i = 0 ; i < users.length ; i++) {
    let user = users [i] ;
    
    console.log(user.name) ;
}

// 2 Récupérer la liste des villes

const users = [
  { id: 1, name: "Kamal", age: 22, city: "Marrakech", score: 45 },
  { id: 2, name: "Sami", age: 30, city: "Rabat", score: 72 },
  { id: 3, name: "Issam", age: 28, city: "Marrakech", score: 60 },
  { id: 4, name: "Oualid", age: 19, city: "Agadir", score: 33 },
  { id: 5, name: "Hassan", age: 33, city: "Casablanca", score: 80 },
  { id: 6, name: "Farah", age: 25, city: "Marrakech", score: 50 },
  { id: 7, name: "Salma", age: 40, city: "Rabat", score: 90 },
  { id: 8, name: "Hanae", age: 21, city: "Marrakech", score: 41 },
  { id: 9, name: "Ibrahim", age: 27, city: "Casablanca", score: 55 },
  { id: 10, name: "Jade", age: 24, city: "Agadir", score: 48 }
];




for (let i = 0 ; i < users.length ; i++) {
    let user = users [i] ;
    
    console.log(user.city) ;
}

//3  Trouver l’utilisateur avec l’id = 3
const users = [
  { id: 1, name: "Kamal", age: 22, city: "Marrakech", score: 45 },
  { id: 2, name: "Sami", age: 30, city: "Rabat", score: 72 },
  { id: 3, name: "Issam", age: 28, city: "Marrakech", score: 60 },
  { id: 4, name: "Oualid", age: 19, city: "Agadir", score: 33 },
  { id: 5, name: "Hassan", age: 33, city: "Casablanca", score: 80 },
  { id: 6, name: "Farah", age: 25, city: "Marrakech", score: 50 },
  { id: 7, name: "Salma", age: 40, city: "Rabat", score: 90 },
  { id: 8, name: "Hanae", age: 21, city: "Marrakech", score: 41 },
  { id: 9, name: "Ibrahim", age: 27, city: "Casablanca", score: 55 },
  { id: 10, name: "Jade", age: 24, city: "Agadir", score: 48 }
];


let result = [] ;

for (let i = 0 ; i < users.length ; i++) {
    let user = users [i] ;
    
    if (user.id === 3 ) {
        result.push(user) ;
    }
}
console.log(result) ;


//4 Trouver l’utilisateur le plus jeune   sifto chat ycher7o surtout if kifach katkon mo9arana entre ar9am 


const users = [
  { id: 1, name: "Kamal", age: 22, city: "Marrakech", score: 45 },
  { id: 2, name: "Sami", age: 30, city: "Rabat", score: 72 },
  { id: 3, name: "Issam", age: 28, city: "Marrakech", score: 60 },
  { id: 4, name: "Oualid", age: 19, city: "Agadir", score: 33 },
  { id: 5, name: "Hassan", age: 33, city: "Casablanca", score: 80 },
  { id: 6, name: "Farah", age: 25, city: "Marrakech", score: 50 },
  { id: 7, name: "Salma", age: 40, city: "Rabat", score: 90 },
  { id: 8, name: "Hanae", age: 21, city: "Marrakech", score: 41 },
  { id: 9, name: "Ibrahim", age: 27, city: "Casablanca", score: 55 },
  { id: 10, name: "Jade", age: 24, city: "Agadir", score: 48 }
];



let minAge = users[0] ;

for (let i = 0 ; i < users.length ; i++) {
    let user = users [i] ;
    
    if (user.age < minAge.age ) {
        minAge = user ; // hna rah user hewa li b9a fih asghar age w kan3tiw dik 9imal variable minAge
    }
}
console.log(minAge) ;


//5   Trouver l’utilisateur le plus âgé



const users = [
  { id: 1, name: "Kamal", age: 22, city: "Marrakech", score: 45 },
  { id: 2, name: "Sami", age: 30, city: "Rabat", score: 72 },
  { id: 3, name: "Issam", age: 28, city: "Marrakech", score: 60 },
  { id: 4, name: "Oualid", age: 19, city: "Agadir", score: 33 },
  { id: 5, name: "Hassan", age: 33, city: "Casablanca", score: 80 },
  { id: 6, name: "Farah", age: 25, city: "Marrakech", score: 50 },
  { id: 7, name: "Salma", age: 40, city: "Rabat", score: 90 },
  { id: 8, name: "Hanae", age: 21, city: "Marrakech", score: 41 },
  { id: 9, name: "Ibrahim", age: 27, city: "Casablanca", score: 55 },
  { id: 10, name: "Jade", age: 24, city: "Agadir", score: 48 }
];



let minAge = users[0] ;  // hadi smo katmetel wach index 

for (let i = 0 ; i < users.length ; i++) {
    let user = users [i] ;
    
    if (user.age > minAge.age ) { // i hya li kate7erek w i kayna daba f user 
        minAge = user ; // hna rah user hewa li b9a fih asghar age w kan3tiw dik 9ima l variable minAge
    }
}
console.log(minAge) ;







//6 Calculer la somme des scores

const users = [
  { id: 1, name: "Kamal", age: 22, city: "Marrakech", score: 45 },
  { id: 2, name: "Sami", age: 30, city: "Rabat", score: 72 },
  { id: 3, name: "Issam", age: 28, city: "Marrakech", score: 60 },
  { id: 4, name: "Oualid", age: 19, city: "Agadir", score: 33 },
  { id: 5, name: "Hassan", age: 33, city: "Casablanca", score: 80 },
  { id: 6, name: "Farah", age: 25, city: "Marrakech", score: 50 },
  { id: 7, name: "Salma", age: 40, city: "Rabat", score: 90 },
  { id: 8, name: "Hanae", age: 21, city: "Marrakech", score: 41 },
  { id: 9, name: "Ibrahim", age: 27, city: "Casablanca", score: 55 },
  { id: 10, name: "Jade", age: 24, city: "Agadir", score: 48 }
];



let total = 0 ;

for (let i = 0 ; i < users.length ; i++) {
    let user = users [i] ;
    
    total = total + user.score ;
}
console.log(total) ;



//7  Calculer la moyenne d’âge


const users = [
  { id: 1, name: "Kamal", age: 22, city: "Marrakech", score: 45 },
  { id: 2, name: "Sami", age: 30, city: "Rabat", score: 72 },
  { id: 3, name: "Issam", age: 28, city: "Marrakech", score: 60 },
  { id: 4, name: "Oualid", age: 19, city: "Agadir", score: 33 },
  { id: 5, name: "Hassan", age: 33, city: "Casablanca", score: 80 },
  { id: 6, name: "Farah", age: 25, city: "Marrakech", score: 50 },
  { id: 7, name: "Salma", age: 40, city: "Rabat", score: 90 },
  { id: 8, name: "Hanae", age: 21, city: "Marrakech", score: 41 },
  { id: 9, name: "Ibrahim", age: 27, city: "Casablanca", score: 55 },
  { id: 10, name: "Jade", age: 24, city: "Agadir", score: 48 }
];



let total = 0 ;
let count = 0 ;


for (let i = 0 ; i < users.length ; i++) {
    let user = users [i] ;
    
    total = total + user.age ;
    count++ ;
    
    
}
   let avg = total / count ;
console.log(avg) ;


//8  Vérifier si tous les utilisateurs ont un score > 30


const users = [
  { id: 1, name: "Kamal", age: 22, city: "Marrakech", score: 45 },
  { id: 2, name: "Sami", age: 30, city: "Rabat", score: 72 },
  { id: 3, name: "Issam", age: 28, city: "Marrakech", score: 60 },
  { id: 4, name: "Oualid", age: 19, city: "Agadir", score: 33 },
  { id: 5, name: "Hassan", age: 33, city: "Casablanca", score: 80 },
  { id: 6, name: "Farah", age: 25, city: "Marrakech", score: 50 },
  { id: 7, name: "Salma", age: 40, city: "Rabat", score: 90 },
  { id: 8, name: "Hanae", age: 21, city: "Marrakech", score: 41 },
  { id: 9, name: "Ibrahim", age: 27, city: "Casablanca", score: 55 },
  { id: 10, name: "Jade", age: 24, city: "Agadir", score: 48 }
];




let found = false ;

for (let i = 0 ; i < users.length ; i++) {
    let user = users [i] ;
    
   if (user.score > 30){
       
      found = true ;
   }
    
    
}
   
console.log(found) ;



//9 Vérifier si au moins un utilisateur est de Agadir

const users = [
  { id: 1, name: "Kamal", age: 22, city: "Marrakech", score: 45 },
  { id: 2, name: "Sami", age: 30, city: "Rabat", score: 72 },
  { id: 3, name: "Issam", age: 28, city: "Marrakech", score: 60 },
  { id: 4, name: "Oualid", age: 19, city: "Agadir", score: 33 },
  { id: 5, name: "Hassan", age: 33, city: "Casablanca", score: 80 },
  { id: 6, name: "Farah", age: 25, city: "Marrakech", score: 50 },
  { id: 7, name: "Salma", age: 40, city: "Rabat", score: 90 },
  { id: 8, name: "Hanae", age: 21, city: "Marrakech", score: 41 },
  { id: 9, name: "Ibrahim", age: 27, city: "Casablanca", score: 55 },
  { id: 10, name: "Jade", age: 24, city: "Agadir", score: 48 }
];




let found = false ;

for (let i = 0 ; i < users.length ; i++) {
    let user = users [i] ;
    
   if (user.city === "Agadir"){
       
      found = true ;
   }
    
    
}
   
console.log(found) ;


//10  Obtenir la liste des id

const users = [
  { id: 1, name: "Kamal", age: 22, city: "Marrakech", score: 45 },
  { id: 2, name: "Sami", age: 30, city: "Rabat", score: 72 },
  { id: 3, name: "Issam", age: 28, city: "Marrakech", score: 60 },
  { id: 4, name: "Oualid", age: 19, city: "Agadir", score: 33 },
  { id: 5, name: "Hassan", age: 33, city: "Casablanca", score: 80 },
  { id: 6, name: "Farah", age: 25, city: "Marrakech", score: 50 },
  { id: 7, name: "Salma", age: 40, city: "Rabat", score: 90 },
  { id: 8, name: "Hanae", age: 21, city: "Marrakech", score: 41 },
  { id: 9, name: "Ibrahim", age: 27, city: "Casablanca", score: 55 },
  { id: 10, name: "Jade", age: 24, city: "Agadir", score: 48 }
];






for (let i = 0 ; i < users.length ; i++) {
    let user = users [i] ;
    
    
    console.log(user.id) ;
    
}
   


//11   Filtrer les utilisateurs ayant un score supérieur à 50

const users = [
  { id: 1, name: "Kamal", age: 22, city: "Marrakech", score: 45 },
  { id: 2, name: "Sami", age: 30, city: "Rabat", score: 72 },
  { id: 3, name: "Issam", age: 28, city: "Marrakech", score: 60 },
  { id: 4, name: "Oualid", age: 19, city: "Agadir", score: 33 },
  { id: 5, name: "Hassan", age: 33, city: "Casablanca", score: 80 },
  { id: 6, name: "Farah", age: 25, city: "Marrakech", score: 50 },
  { id: 7, name: "Salma", age: 40, city: "Rabat", score: 90 },
  { id: 8, name: "Hanae", age: 21, city: "Marrakech", score: 41 },
  { id: 9, name: "Ibrahim", age: 27, city: "Casablanca", score: 55 },
  { id: 10, name: "Jade", age: 24, city: "Agadir", score: 48 }
];



let result = [] ;


for (let i = 0 ; i < users.length ; i++) {
    let user = users [i] ;
    
    if (user.score > 50) {
        result.push(user) ;
    }
    
    
}
   
console.log(result) ;



//12  Filtrer les utilisateurs vivant à Marrakech

const users = [
  { id: 1, name: "Kamal", age: 22, city: "Marrakech", score: 45 },
  { id: 2, name: "Sami", age: 30, city: "Rabat", score: 72 },
  { id: 3, name: "Issam", age: 28, city: "Marrakech", score: 60 },
  { id: 4, name: "Oualid", age: 19, city: "Agadir", score: 33 },
  { id: 5, name: "Hassan", age: 33, city: "Casablanca", score: 80 },
  { id: 6, name: "Farah", age: 25, city: "Marrakech", score: 50 },
  { id: 7, name: "Salma", age: 40, city: "Rabat", score: 90 },
  { id: 8, name: "Hanae", age: 21, city: "Marrakech", score: 41 },
  { id: 9, name: "Ibrahim", age: 27, city: "Casablanca", score: 55 },
  { id: 10, name: "Jade", age: 24, city: "Agadir", score: 48 }
];



let result = [] ;


for (let i = 0 ; i < users.length ; i++) {
    let user = users [i] ;
    
    if (user.city === "Marrakech") {
        result.push(user) ;
    }
    
    
}
   
console.log(result) ;



/// Intermédiaire 
//1  Trier les utilisateurs par âge (croissant)


const users = [
  { id: 1, name: "Kamal", age: 22, city: "Marrakech", score: 45 },
  { id: 2, name: "Sami", age: 30, city: "Rabat", score: 72 },
  { id: 3, name: "Issam", age: 28, city: "Marrakech", score: 60 },
  { id: 4, name: "Oualid", age: 19, city: "Agadir", score: 33 },
  { id: 5, name: "Hassan", age: 33, city: "Casablanca", score: 80 },
  { id: 6, name: "Farah", age: 25, city: "Marrakech", score: 50 },
  { id: 7, name: "Salma", age: 40, city: "Rabat", score: 90 },
  { id: 8, name: "Hanae", age: 21, city: "Marrakech", score: 41 },
  { id: 9, name: "Ibrahim", age: 27, city: "Casablanca", score: 55 },
  { id: 10, name: "Jade", age: 24, city: "Agadir", score: 48 }
];


//men sghir lkbir 



for (let i = 0 ; i < users.length ; i++) {
    for(let j = i+1 ; j < users.length ; j++) {
        
        
        if (users[i].age > users[j].age) {
            let temp = users[i] ;
            users[i] = users[j] ;
            users[j] = temp ;
        }
    }
    
}
console.log(users) ;
   
//2  Trier par score (décroissant)

const users = [
  { id: 1, name: "Kamal", age: 22, city: "Marrakech", score: 45 },
  { id: 2, name: "Sami", age: 30, city: "Rabat", score: 72 },
  { id: 3, name: "Issam", age: 28, city: "Marrakech", score: 60 },
  { id: 4, name: "Oualid", age: 19, city: "Agadir", score: 33 },
  { id: 5, name: "Hassan", age: 33, city: "Casablanca", score: 80 },
  { id: 6, name: "Farah", age: 25, city: "Marrakech", score: 50 },
  { id: 7, name: "Salma", age: 40, city: "Rabat", score: 90 },
  { id: 8, name: "Hanae", age: 21, city: "Marrakech", score: 41 },
  { id: 9, name: "Ibrahim", age: 27, city: "Casablanca", score: 55 },
  { id: 10, name: "Jade", age: 24, city: "Agadir", score: 48 }
];


//men  lkbir  l sghir



for (let i = 0 ; i < users.length ; i++) {
    for(let j = i+1 ; j < users.length ; j++) {
        
        
        if (users[i].age < users[j].age) {
            let temp = users[i] ;
            users[i] = users[j] ;
            users[j] = temp ;
        }
    }
    
}
console.log(users) ;
   


//3 Ajouter une propriété status: "active" à chaque utilisateur


const users = [
  { id: 1, name: "Kamal", age: 22, city: "Marrakech", score: 45 },
  { id: 2, name: "Sami", age: 30, city: "Rabat", score: 72 },
  { id: 3, name: "Issam", age: 28, city: "Marrakech", score: 60 },
  { id: 4, name: "Oualid", age: 19, city: "Agadir", score: 33 },
  { id: 5, name: "Hassan", age: 33, city: "Casablanca", score: 80 },
  { id: 6, name: "Farah", age: 25, city: "Marrakech", score: 50 },
  { id: 7, name: "Salma", age: 40, city: "Rabat", score: 90 },
  { id: 8, name: "Hanae", age: 21, city: "Marrakech", score: 41 },
  { id: 9, name: "Ibrahim", age: 27, city: "Casablanca", score: 55 },
  { id: 10, name: "Jade", age: 24, city: "Agadir", score: 48 }
];



let result = [];


for (let i = 0 ; i < users.length ; i++) {
    let user = users[i];
        
        user.status = "active" ;
       
       result.push(user);
    }
    

console.log(result) ;
   



// or 

const users = [
  { id: 1, name: "Kamal", age: 22, city: "Marrakech", score: 45 },
  { id: 2, name: "Sami", age: 30, city: "Rabat", score: 72 },
  { id: 3, name: "Issam", age: 28, city: "Marrakech", score: 60 },
  { id: 4, name: "Oualid", age: 19, city: "Agadir", score: 33 },
  { id: 5, name: "Hassan", age: 33, city: "Casablanca", score: 80 },
  { id: 6, name: "Farah", age: 25, city: "Marrakech", score: 50 },
  { id: 7, name: "Salma", age: 40, city: "Rabat", score: 90 },
  { id: 8, name: "Hanae", age: 21, city: "Marrakech", score: 41 },
  { id: 9, name: "Ibrahim", age: 27, city: "Casablanca", score: 55 },
  { id: 10, name: "Jade", age: 24, city: "Agadir", score: 48 }
];



let result = [];


for (let i = 0 ; i < users.length ; i++) {
    let user = {...users[i] , status : "active"} ;
        
      //  user.status = "active" ;
       
       result.push(user);
    }
    

console.log(result) ;   

//4  Créer un tableau contenant uniquement les objets {name, score}


const users = [
  { id: 1, name: "Kamal", age: 22, city: "Marrakech", score: 45 },
  { id: 2, name: "Sami", age: 30, city: "Rabat", score: 72 },
  { id: 3, name: "Issam", age: 28, city: "Marrakech", score: 60 },
  { id: 4, name: "Oualid", age: 19, city: "Agadir", score: 33 },
  { id: 5, name: "Hassan", age: 33, city: "Casablanca", score: 80 },
  { id: 6, name: "Farah", age: 25, city: "Marrakech", score: 50 },
  { id: 7, name: "Salma", age: 40, city: "Rabat", score: 90 },
  { id: 8, name: "Hanae", age: 21, city: "Marrakech", score: 41 },
  { id: 9, name: "Ibrahim", age: 27, city: "Casablanca", score: 55 },
  { id: 10, name: "Jade", age: 24, city: "Agadir", score: 48 }
];



let result = [] ;


for (let i = 0 ; i < users.length ; i++) {
    let user = users[i];
        
        let newUser = {
            name : user.name , score : user.score 
        } ;
        
        result.push(newUser) ;
    }
    

console.log(result) ;   











/////had exercice derto rasi ne7eseb kul city che7al kat3awed w nekherej gha city li mktobin gha mera w7da y3ni mam3awdinch



const users = [
  { id: 1, name: "Kamal", age: 22, city: "Marrakech", score: 45 },
  { id: 2, name: "Sami", age: 30, city: "Rabat", score: 72 },
  { id: 3, name: "Issam", age: 28, city: "Marrakech", score: 60 },
  { id: 4, name: "Oualid", age: 19, city: "Agadir", score: 33 },
  { id: 5, name: "Hassan", age: 33, city: "Casablanca", score: 80 },
  { id: 6, name: "Farah", age: 25, city: "Marrakech", score: 50 },
  { id: 7, name: "Salma", age: 40, city: "Rabat", score: 90 },
  { id: 8, name: "Hanae", age: 21, city: "Marrakech", score: 41 },
  { id: 9, name: "Ibrahim", age: 27, city: "Casablanca", score: 55 },
  { id: 10, name: "Jade", age: 24, city: "Agadir", score: 48 }
];



let count = [] ;


for (let i = 0 ; i < users.length ; i++) {
    let user = users[i];
        let key = user.city ;
       if(count[key] === undefined) {
           count[key] = 1 ;
       } else {
           count[key]++;
       }
    }
    
    let result = [] ;
    
    for (let key in count) {
        if(count[key] === 1) {
            count.push(key);
        }
    }
    

console.log(result) ;   

//5 Récupérer la liste des villes sans doublons

const users = [
  { id: 1, name: "Kamal", age: 22, city: "Marrakech", score: 45 },
  { id: 2, name: "Sami", age: 30, city: "Rabat", score: 72 },
  { id: 3, name: "Issam", age: 28, city: "Marrakech", score: 60 },
  { id: 4, name: "Oualid", age: 19, city: "Agadir", score: 33 },
  { id: 5, name: "Hassan", age: 33, city: "Casablanca", score: 80 },
  { id: 6, name: "Farah", age: 25, city: "Marrakech", score: 50 },
  { id: 7, name: "Salma", age: 40, city: "Rabat", score: 90 },
  { id: 8, name: "Hanae", age: 21, city: "Marrakech", score: 41 },
  { id: 9, name: "Ibrahim", age: 27, city: "Casablanca", score: 55 },
  { id: 10, name: "Jade", age: 24, city: "Agadir", score: 48 }
];



let result = [] ;


for (let i = 0 ; i < users.length ; i++) {
    let user = users[i].city;
    //let city = users[i].city ;
   
  
       if(result.includes(user) === false) { // ila had city makaynach f resultats dekhelha   hna kan9elbo 
           result.push(user); // hadi bach njeme3 city bla tikrar 
   }
    }
    


console.log(result) ;   



// 6  Trouver l’utilisateur ayant le score le plus proche de 50


const users = [
  { id: 1, name: "Kamal", age: 22, city: "Marrakech", score: 45 },
  { id: 2, name: "Sami", age: 30, city: "Rabat", score: 72 },
  { id: 3, name: "Issam", age: 28, city: "Marrakech", score: 60 },
  { id: 4, name: "Oualid", age: 19, city: "Agadir", score: 33 },
  { id: 5, name: "Hassan", age: 33, city: "Casablanca", score: 80 },
  { id: 6, name: "Farah", age: 25, city: "Marrakech", score: 50 },
  { id: 7, name: "Salma", age: 40, city: "Rabat", score: 90 },
  { id: 8, name: "Hanae", age: 21, city: "Marrakech", score: 41 },
  { id: 9, name: "Ibrahim", age: 27, city: "Casablanca", score: 55 },
  { id: 10, name: "Jade", age: 24, city: "Agadir", score: 48 }
];



let bestUser = users[0] ;
let minDifference = Math.abs(users[0].score - 50 );


for (let i = 0 ; i < users.length ; i++) {
    let user = users[i];
    
   let  difference = Math.abs(user.score - 50) ;
   
   
  if ( difference < minDifference ) {
  
  
    bestUser = user ;
    minDifference = difference ;
   }
    }
    


console.log(bestUser) ;   


//7  Grouper les utilisateurs par ville  // hada fehemo mezyan ai rah chere7 mezyan chofo 
 

const users = [
  { id: 1, name: "Kamal", age: 22, city: "Marrakech", score: 45 },
  { id: 2, name: "Sami", age: 30, city: "Rabat", score: 72 },
  { id: 3, name: "Issam", age: 28, city: "Marrakech", score: 60 },
  { id: 4, name: "Oualid", age: 19, city: "Agadir", score: 33 },
  { id: 5, name: "Hassan", age: 33, city: "Casablanca", score: 80 },
  { id: 6, name: "Farah", age: 25, city: "Marrakech", score: 50 },
  { id: 7, name: "Salma", age: 40, city: "Rabat", score: 90 },
  { id: 8, name: "Hanae", age: 21, city: "Marrakech", score: 41 },
  { id: 9, name: "Ibrahim", age: 27, city: "Casablanca", score: 55 },
  { id: 10, name: "Jade", age: 24, city: "Agadir", score: 48 }
];



let result = {};


for (let i = 0 ; i < users.length ; i++) {
    let user = users[i];
    let city = user.city ;
    
 
    if (result[city] === undefined){
        result[city] = [] ;
    

    }
    
    result[city].push(user);
}


console.log(result) ;   


//8   Compter combien d’utilisateurs ont un score ≥ 60


const users = [
  { id: 1, name: "Kamal", age: 22, city: "Marrakech", score: 45 },
  { id: 2, name: "Sami", age: 30, city: "Rabat", score: 72 },
  { id: 3, name: "Issam", age: 28, city: "Marrakech", score: 60 },
  { id: 4, name: "Oualid", age: 19, city: "Agadir", score: 33 },
  { id: 5, name: "Hassan", age: 33, city: "Casablanca", score: 80 },
  { id: 6, name: "Farah", age: 25, city: "Marrakech", score: 50 },
  { id: 7, name: "Salma", age: 40, city: "Rabat", score: 90 },
  { id: 8, name: "Hanae", age: 21, city: "Marrakech", score: 41 },
  { id: 9, name: "Ibrahim", age: 27, city: "Casablanca", score: 55 },
  { id: 10, name: "Jade", age: 24, city: "Agadir", score: 48 }
];



let count = 0 ;


for (let i = 0 ; i < users.length ; i++) {
    let user = users[i];

  if (user.score >= 60) {
      count++ ;
  }
}


console.log(count) ;   



//9 Modifier l’utilisateur avec id 5 pour ajouter scoreBonus = score * 2


const users = [
  { id: 1, name: "Kamal", age: 22, city: "Marrakech", score: 45 },
  { id: 2, name: "Sami", age: 30, city: "Rabat", score: 72 },
  { id: 3, name: "Issam", age: 28, city: "Marrakech", score: 60 },
  { id: 4, name: "Oualid", age: 19, city: "Agadir", score: 33 },
  { id: 5, name: "Hassan", age: 33, city: "Casablanca", score: 80 },
  { id: 6, name: "Farah", age: 25, city: "Marrakech", score: 50 },
  { id: 7, name: "Salma", age: 40, city: "Rabat", score: 90 },
  { id: 8, name: "Hanae", age: 21, city: "Marrakech", score: 41 },
  { id: 9, name: "Ibrahim", age: 27, city: "Casablanca", score: 55 },
  { id: 10, name: "Jade", age: 24, city: "Agadir", score: 48 }
];



 let result = [] ;


for (let i = 0 ; i < users.length ; i++) {
    let user = users[i];

  if (user.id === 5 ) {
     user.bonus = user.score * 2  ;
     
     result.push(user);
  }
}


console.log(result) ;   

///or



const users = [
  { id: 1, name: "Kamal", age: 22, city: "Marrakech", score: 45 },
  { id: 2, name: "Sami", age: 30, city: "Rabat", score: 72 },
  { id: 3, name: "Issam", age: 28, city: "Marrakech", score: 60 },
  { id: 4, name: "Oualid", age: 19, city: "Agadir", score: 33 },
  { id: 5, name: "Hassan", age: 33, city: "Casablanca", score: 80 },
  { id: 6, name: "Farah", age: 25, city: "Marrakech", score: 50 },
  { id: 7, name: "Salma", age: 40, city: "Rabat", score: 90 },
  { id: 8, name: "Hanae", age: 21, city: "Marrakech", score: 41 },
  { id: 9, name: "Ibrahim", age: 27, city: "Casablanca", score: 55 },
  { id: 10, name: "Jade", age: 24, city: "Agadir", score: 48 }
];



 //let result = [] ;


for (let i = 0 ; i < users.length ; i++) {
    let user = users[i];

  if (user.id === 5 ) {
     user.bonus = user.score * 2  ;
     
     //result.push(user);
  }
}


console.log(users) ;   






//10 Filtrer les utilisateurs dont le nom commence par une voyelle

const users = [
  { id: 1, name: "Kamal", age: 22, city: "Marrakech", score: 45 },
  { id: 2, name: "Sami", age: 30, city: "Rabat", score: 72 },
  { id: 3, name: "Issam", age: 28, city: "Marrakech", score: 60 },
  { id: 4, name: "Oualid", age: 19, city: "Agadir", score: 33 },
  { id: 5, name: "Hassan", age: 33, city: "Casablanca", score: 80 },
  { id: 6, name: "Farah", age: 25, city: "Marrakech", score: 50 },
  { id: 7, name: "Salma", age: 40, city: "Rabat", score: 90 },
  { id: 8, name: "Hanae", age: 21, city: "Marrakech", score: 41 },
  { id: 9, name: "Ibrahim", age: 27, city: "Casablanca", score: 55 },
  { id: 10, name: "Jade", age: 24, city: "Agadir", score: 48 }
];



 let result = [] ;



for (let i = 0 ; i < users.length ; i++) {
    let user = users[i];

let firstLetter = user.name[0];

  if (firstLetter === "A" || firstLetter === "E" || firstLetter === "I" || firstLetter === "O" || firstLetter === "U" || firstLetter === "Y" ) {
       
     
     result.push(user);
  }
}

console.log(result) ;   



//11   Supprimer les utilisateurs ayant un âge < 25



const users = [
  { id: 1, name: "Kamal", age: 22, city: "Marrakech", score: 45 },
  { id: 2, name: "Sami", age: 30, city: "Rabat", score: 72 },
  { id: 3, name: "Issam", age: 28, city: "Marrakech", score: 60 },
  { id: 4, name: "Oualid", age: 19, city: "Agadir", score: 33 },
  { id: 5, name: "Hassan", age: 33, city: "Casablanca", score: 80 },
  { id: 6, name: "Farah", age: 25, city: "Marrakech", score: 50 },
  { id: 7, name: "Salma", age: 40, city: "Rabat", score: 90 },
  { id: 8, name: "Hanae", age: 21, city: "Marrakech", score: 41 },
  { id: 9, name: "Ibrahim", age: 27, city: "Casablanca", score: 55 },
  { id: 10, name: "Jade", age: 24, city: "Agadir", score: 48 }
];



 let result = [] ;



for (let i = 0 ; i < users.length ; i++) {
    let user = users[i];



  if (user.age > 25) {
       
     
     result.push(user);
  }
}


console.log(result) ;   

//12  Vérifier si tous les utilisateurs vivent dans les 4 grandes villes suivantes : Casablanca, Marrakech, Agadir, Rabat

const users = [
  { id: 1, name: "Kamal", age: 22, city: "Marrakech", score: 45 },
  { id: 2, name: "Sami", age: 30, city: "Rabat", score: 72 },
  { id: 3, name: "Issam", age: 28, city: "Marrakech", score: 60 },
  { id: 4, name: "Oualid", age: 19, city: "Agadir", score: 33 },
  { id: 5, name: "Hassan", age: 33, city: "Casablanca", score: 80 },
  { id: 6, name: "Farah", age: 25, city: "Marrakech", score: 50 },
  { id: 7, name: "Salma", age: 40, city: "Rabat", score: 90 },
  { id: 8, name: "Hanae", age: 21, city: "Marrakech", score: 41 },
  { id: 9, name: "Ibrahim", age: 27, city: "Casablanca", score: 55 },
  { id: 10, name: "Jade", age: 24, city: "Agadir", score: 48 }
];



const cities = ["Casablanca", "Marrakech", "Agadir", "Rabat"];

let verification = true;

for (let i = 0; i < users.length; i++) {
    let user = users[i];

    if (!cities.includes(user.city)) {   // wach city dyal user kayna f la2i7a dyal city mesmo7 biha li hya cities w m3a ! ye3ni wach city makaynach f 9a2ima li hya cities 
        verification = false;
        
    }
}

console.log(verification);



// advanced exercice   

//1  Calculer la distribution des âges sous forme d’objet

const users = [
  { id: 1, name: "Kamal", age: 22, city: "Marrakech", score: 45 },
  { id: 2, name: "Sami", age: 30, city: "Rabat", score: 72 },
  { id: 3, name: "Issam", age: 28, city: "Marrakech", score: 60 },
  { id: 4, name: "Oualid", age: 19, city: "Agadir", score: 33 },
  { id: 5, name: "Hassan", age: 33, city: "Casablanca", score: 80 },
  { id: 6, name: "Farah", age: 25, city: "Marrakech", score: 50 },
  { id: 7, name: "Salma", age: 40, city: "Rabat", score: 90 },
  { id: 8, name: "Hanae", age: 21, city: "Marrakech", score: 41 },
  { id: 9, name: "Ibrahim", age: 27, city: "Casablanca", score: 55 },
  { id: 10, name: "Jade", age: 24, city: "Agadir", score: 48 }
];





let count = {};

for (let i = 0; i < users.length; i++) {
    let user = users[i];
    let key = user.age ;
    
    if (count[key]=== undefined){
        count[key]= 1 ;
    }

  else {
      cpint[key] ++;
  }
        
    
}

console.log(count);



//2  Créer un tableau trié par ordre alphabétique des prénoms

const users = [
  { id: 1, name: "Kamal", age: 22, city: "Marrakech", score: 45 },
  { id: 2, name: "Sami", age: 30, city: "Rabat", score: 72 },
  { id: 3, name: "Issam", age: 28, city: "Marrakech", score: 60 },
  { id: 4, name: "Oualid", age: 19, city: "Agadir", score: 33 },
  { id: 5, name: "Hassan", age: 33, city: "Casablanca", score: 80 },
  { id: 6, name: "Farah", age: 25, city: "Marrakech", score: 50 },
  { id: 7, name: "Salma", age: 40, city: "Rabat", score: 90 },
  { id: 8, name: "Hanae", age: 21, city: "Marrakech", score: 41 },
  { id: 9, name: "Ibrahim", age: 27, city: "Casablanca", score: 55 },
  { id: 10, name: "Jade", age: 24, city: "Agadir", score: 48 }
];


let result = [];

// tri sorting trtib 

for (let i = 0; i < users.length; i++) {
    
    for (let j = i+1; j < users.length; j++) {
       
         
        
        if (users[i].name > users[j].name) {
            
             let temp = users[i] ;
             users[i] = users[j];
             users[j] = temp ;
            
        }
    }
}

//nekherej gha name
for (let i = 0; i < users.length; i++){
    
    let user = users[i];
     result.push(user.name); 
}

 
console.log(result);



//3 Créer un objet indexé par id    


const users = [
  { id: 1, name: "Kamal", age: 22, city: "Marrakech", score: 45 },
  { id: 2, name: "Sami", age: 30, city: "Rabat", score: 72 },
  { id: 3, name: "Issam", age: 28, city: "Marrakech", score: 60 },
  { id: 4, name: "Oualid", age: 19, city: "Agadir", score: 33 },
  { id: 5, name: "Hassan", age: 33, city: "Casablanca", score: 80 },
  { id: 6, name: "Farah", age: 25, city: "Marrakech", score: 50 },
  { id: 7, name: "Salma", age: 40, city: "Rabat", score: 90 },
  { id: 8, name: "Hanae", age: 21, city: "Marrakech", score: 41 },
  { id: 9, name: "Ibrahim", age: 27, city: "Casablanca", score: 55 },
  { id: 10, name: "Jade", age: 24, city: "Agadir", score: 48 }
];


let result = {};



for (let i = 0; i < users.length; i++) {
    
    let user = users [i] ;
    
    result[user.id] = user ;
       
    }

 
console.log(result);












const users = [
  { id: 1, name: "Kamal", age: 22, city: "Marrakech", score: 45 },
  { id: 2, name: "Sami", age: 30, city: "Rabat", score: 72 },
  { id: 3, name: "Issam", age: 28, city: "Marrakech", score: 60 },
  { id: 4, name: "Oualid", age: 19, city: "Agadir", score: 33 },
  { id: 5, name: "Hassan", age: 33, city: "Casablanca", score: 80 },
  { id: 6, name: "Farah", age: 25, city: "Marrakech", score: 50 },
  { id: 7, name: "Salma", age: 40, city: "Rabat", score: 90 },
  { id: 8, name: "Hanae", age: 21, city: "Marrakech", score: 41 },
  { id: 9, name: "Ibrahim", age: 27, city: "Casablanca", score: 55 },
  { id: 10, name: "Jade", age: 24, city: "Agadir", score: 48 }
];


let result = {};



for (let i = 0; i < users.length; i++) {
    
    let user = users [i] ; // nakhed user wa7ed fkol dora 
    
    result[user.id] = user ; // kanste3emelo id ka key dakhel object 
       
    }

 
console.log(result);

//4 Créer un système de recherche (mini search engine)


const users = [
  { id: 1, name: "Kamal", age: 22, city: "Marrakech", score: 45 },
  { id: 2, name: "Sami", age: 30, city: "Rabat", score: 72 },
  { id: 3, name: "Issam", age: 28, city: "Marrakech", score: 60 },
  { id: 4, name: "Oualid", age: 19, city: "Agadir", score: 33 },
  { id: 5, name: "Hassan", age: 33, city: "Casablanca", score: 80 },
  { id: 6, name: "Farah", age: 25, city: "Marrakech", score: 50 },
  { id: 7, name: "Salma", age: 40, city: "Rabat", score: 90 },
  { id: 8, name: "Hanae", age: 21, city: "Marrakech", score: 41 },
  { id: 9, name: "Ibrahim", age: 27, city: "Casablanca", score: 55 },
  { id: 10, name: "Jade", age: 24, city: "Agadir", score: 48 }
];


let result = [];

let query = "sa" ; // kelmet be7et li mostkhdim dekhelha 

for (let i = 0; i < users.length; i++) {
    let user = users [i] ; 
    
   if ( user.name.toLowerCase().includes(query) ) { //includes for research //toLowerCase 3la 7esab taw7id 7orof A a   users masder dyal donnes    //nchuf wach user name fih query 
   // includes(query) wach 2isem user fih klma li smeyetha query 
       result.push(user);
   }
    
       
    }
    
    // let query = "sa";
    // "Sami".includes(query)   // true
    // "Salma".includes(query)  // true
    // "Kamal".includes(query)  // false
      
      
      // includes("sa") nefes result dyal includes(query)
 
console.log(result);



//5  Transformer la structure pour regrouper par ville avec moyenne des scores

const users = [
  { id: 1, name: "Kamal", age: 22, city: "Marrakech", score: 45 },
  { id: 2, name: "Sami", age: 30, city: "Rabat", score: 72 },
  { id: 3, name: "Issam", age: 28, city: "Marrakech", score: 60 },
  { id: 4, name: "Oualid", age: 19, city: "Agadir", score: 33 },
  { id: 5, name: "Hassan", age: 33, city: "Casablanca", score: 80 },
  { id: 6, name: "Farah", age: 25, city: "Marrakech", score: 50 },
  { id: 7, name: "Salma", age: 40, city: "Rabat", score: 90 },
  { id: 8, name: "Hanae", age: 21, city: "Marrakech", score: 41 },
  { id: 9, name: "Ibrahim", age: 27, city: "Casablanca", score: 55 },
  { id: 10, name: "Jade", age: 24, city: "Agadir", score: 48 }
];

let result = {} ;
 //metlob ndir kul mdina fiha usrs dyalha w ne7eseb average lkul mdina f score dyalha 

// 1. grouping + sum + count
for (let i = 0; i < users.length; i++) {
    let user = users [i] ; 
    let city = user.city ;
    let score = user.score ;
    
    if( result[user.city] === undefined ) { 
    
    result[city] = {total : 0 , count : 0 } ;
    }
    result[city].total = result[city].total + score ;
    result[city].count = result[city].count + 1 ;
    }
for (let city in result) {
    result[city].avg = result[city].total / result[city].count ;
}
console.log(result);  



//6 Trouver la ville avec le plus haut score total

const users = [
  { id: 1, name: "Kamal", age: 22, city: "Marrakech", score: 45 },
  { id: 2, name: "Sami", age: 30, city: "Rabat", score: 72 },
  { id: 3, name: "Issam", age: 28, city: "Marrakech", score: 60 },
  { id: 4, name: "Oualid", age: 19, city: "Agadir", score: 33 },
  { id: 5, name: "Hassan", age: 33, city: "Casablanca", score: 80 },
  { id: 6, name: "Farah", age: 25, city: "Marrakech", score: 50 },
  { id: 7, name: "Salma", age: 40, city: "Rabat", score: 90 },
  { id: 8, name: "Hanae", age: 21, city: "Marrakech", score: 41 },
  { id: 9, name: "Ibrahim", age: 27, city: "Casablanca", score: 55 },
  { id: 10, name: "Jade", age: 24, city: "Agadir", score: 48 }
];

let result = {} ;



// 1. grouping + sum + count
for (let i = 0; i < users.length; i++) {
    let user = users [i] ; 
    let city = user.city
    let score = user.score


if(result[city] === undefined) {
    result[city] = score ;
}else {
    result[city] = result[city] + score ;
}
}


let max = users[0];

for (let city in result) {
    if (result[city].city > max.score ) {
        max = result[city] ;
    }
}


console.log(max.city);  



// or 

const users = [
  { id: 1, name: "Kamal", age: 22, city: "Marrakech", score: 45 },
  { id: 2, name: "Sami", age: 30, city: "Rabat", score: 72 },
  { id: 3, name: "Issam", age: 28, city: "Marrakech", score: 60 },
  { id: 4, name: "Oualid", age: 19, city: "Agadir", score: 33 },
  { id: 5, name: "Hassan", age: 33, city: "Casablanca", score: 80 },
  { id: 6, name: "Farah", age: 25, city: "Marrakech", score: 50 },
  { id: 7, name: "Salma", age: 40, city: "Rabat", score: 90 },
  { id: 8, name: "Hanae", age: 21, city: "Marrakech", score: 41 },
  { id: 9, name: "Ibrahim", age: 27, city: "Casablanca", score: 55 },
  { id: 10, name: "Jade", age: 24, city: "Agadir", score: 48 }
];

let result = {} ;



// 1. grouping + sum + count
for (let i = 0; i < users.length; i++) {
    let user = users [i] ; 
    let city = user.city
    let score = user.score


if(result[city] === undefined) {
    result[city] = score ;
}else {
    result[city] = result[city] + score ;
}
}


let bestCity = "";
let maxScore = 0 ;

for (let city in result) {
    if (result[city] > maxScore ) {   // (result[city] 196 et city marakech  
    // bestCity marakech     maxScore 196 
    
    //city = "Marrakech"
    //result[city] = 196
    //maxScore = 0
    // if (result[city] > maxScore ) kayweli  if (196 > 0)
    // apres twli max score hya 196 maxScore = result[city] ; et city marakech  bestCity = city ; w adi ydoz l rabat city = "Rabat" , result[city] = 162 w ychuf wach 162 > 196 la false et 81 > 196 false alrs makaytbdel walo et apres 135 > 196 false et f fin bestCity = "Marrakech"
 //maxScore = 196 hadi hya city li 3endha akbar total dyal score 
        maxScore = result[city] ;
        bestCity = city ;
    }
}

// had exercice fih 2 afkar etape lwel result[city] = total score y3ni groupingg + sum w etape 2 find max 


console.log(bestCity);  




/// exercice dyal ratrappage 


const panier = [
  { nom: "T-shirt",  prix: 25.99, quantite: 2 },
  { nom: "Jean",     prix: 59.90, quantite: 1 },
  { nom: "Sneakers", prix: 89.00, quantite: 1 },
];
//const reduction = 15; // 15%

let result = {} ;
let totalBrut = 0 ;
for (let i = 0; i < panier.length; i++) {
    let pro = panier [i] ; 

 let produits = pro.prix * pro.quantite ;

totalBrut = totalBrut + produits ;




}

let montantReduc  = totalBrut * 15 / 100 ;
let totalNet = totalBrut - montantReduc ;

result = { totalBrut , montantReduc , totalNet } ;
    
console.log(result);  




// or 

const panier = [
  { nom: "T-shirt",  prix: 25.99, quantite: 2 },
  { nom: "Jean",     prix: 59.90, quantite: 1 },
  { nom: "Sneakers", prix: 89.00, quantite: 1 },
];
//const reduction = 15; // 15%

//let result = {} ;
let totalBrut = 0 ;
for (let i = 0; i < panier.length; i++) {
    let pro = panier [i] ; 

 let produits = pro.prix * pro.quantite ;

totalBrut = totalBrut + produits ;




}

let montantReduc  = totalBrut * 15 / 100 ;
let totalNet = totalBrut - montantReduc ;

result = { totalBrut , montantReduc , totalNet } ;
    
console.log(result);  


// or 

const panier = [
  { nom: "T-shirt",  prix: 25.99, quantite: 2 },
  { nom: "Jean",     prix: 59.90, quantite: 1 },
  { nom: "Sneakers", prix: 89.00, quantite: 1 },
];
//const reduction = 15; // 15%

//let result = {} ;


function calculerPanier(panier) {
let totalBrut = 0 ;
for (let i = 0; i < panier.length; i++) {
    let pro = panier [i] ; 

 let produits = pro.prix * pro.quantite ;

totalBrut = totalBrut + produits ;

}

let montantReduc  = totalBrut * 15 / 100 ;
let totalNet = totalBrut - montantReduc ;

return { totalBrut , montantReduc , totalNet } ;
}
console.log(calculerPanier(panier ) );  


// or 

const panier = [
  { nom: "T-shirt",  prix: 25.99, quantite: 2 },
  { nom: "Jean",     prix: 59.90, quantite: 1 },
  { nom: "Sneakers", prix: 89.00, quantite: 1 },
];
//const reduction = 15; // 15%

//let result = {} ;


function calculerPanier(panier , reduction) {
let totalBrut = 0 ;
for (let i = 0; i < panier.length; i++) {
    let pro = panier [i] ; 

 let produits = pro.prix * pro.quantite ;

totalBrut = totalBrut + produits ;

}

let montantReduc  = totalBrut * reduction / 100 ;
let totalNet = totalBrut - montantReduc ;

return { totalBrut , montantReduc , totalNet } ;
}
console.log(calculerPanier(panier , 15 ) );  




/// 2 eme exercice 


const panier = [
  { nom: "T-shirt",  prix: 25.99, quantite: 2 },
  { nom: "Jean",     prix: 59.90, quantite: 1 },
  { nom: "Sneakers", prix: 89.00, quantite: 1 },
];
//const reduction = 10; // %
//const tva = 20; // %
//const fraisLivraison = 30; // ثابت

let totalBrute = 0 ;

for (let i = 0 ; i < panier.length ; i++){
    let pro = panier[i] ;
    
    let produit = pro.prix * pro.quantite ;
    
    totalBrute = totalBrute + produit ;
    
}

let montantReduction = totalBrute * 10 / 100 ;
let TotalNetORtotalApresReduction = totalBrute - montantReduction ;

let Tva = TotalNetORtotalApresReduction * 20 / 100 ;
let TotalFinal = TotalNetORtotalApresReduction + Tva + 30  ; 


totalBrute = + totalBrute.toFixed(2) ;
montantReduction = + montantReduction.toFixed(2);
TotalNetORtotalApresReduction = + TotalNetORtotalApresReduction.toFixed(2) ;
Tva = + Tva.toFixed(2) ;
TotalFinal = + TotalFinal.toFixed(2) ;


let result = { totalBrute , montantReduction , TotalNetORtotalApresReduction , Tva , TotalFinal } 


console.log(result);

// or


const panier = [
  { nom: "T-shirt",  prix: 25.99, quantite: 2 },
  { nom: "Jean",     prix: 59.90, quantite: 1 },
  { nom: "Sneakers", prix: 89.00, quantite: 1 },
];
//const reduction = 10; // %
//const tva = 20; // %
//const fraisLivraison = 30; // ثابت
function calculerPanier(panier, reduction, tva, fraisLivraison) {
let totalBrute = 0 ;

for (let i = 0 ; i < panier.length ; i++){
    let pro = panier[i] ;
    
    let produit = pro.prix * pro.quantite ;
    
    totalBrute = totalBrute + produit ;
    
}

let montantReduction = totalBrute * 10 / 100 ;
let TotalNetORtotalApresReduction = totalBrute - montantReduction ;

let Tva = TotalNetORtotalApresReduction * 20 / 100 ;
let TotalFinal = TotalNetORtotalApresReduction + Tva + 30  ; 


totalBrute = + totalBrute.toFixed(2) ;
montantReduction = + montantReduction.toFixed(2);
TotalNetORtotalApresReduction = + TotalNetORtotalApresReduction.toFixed(2) ;
Tva = + Tva.toFixed(2) ;
TotalFinal = + TotalFinal.toFixed(2) ;


return { totalBrute , montantReduction , TotalNetORtotalApresReduction , Tva , TotalFinal } ;
}

console.log(calculerPanier(panier));





///3 


const panier = [
  { nom: "T-shirt",  prix: 25.99, quantite: 2 },
  { nom: "Jean",     prix: 59.90, quantite: 1 },
  { nom: "Sneakers", prix: 89.00, quantite: 1 },
];

let promoCode = "SAVE10";
let codeUser = "SAVE10";

let fraisLivraison = 30;
let seuilLivraisonGratuite = 150;
 
let totalBrute = 0 ;

for (let i = 0 ; i < panier.length ; i++){
    let pro = panier[i] ;
    
    
    let produit = pro.prix * pro.quantite ;
    
    totalBrute = totalBrute + produit ;
   
}

let montantReduction = 0;

 if (codeUser === promoCode) {
         montantReduction = totalBrute * 10 / 100 ;
 }
  //  }else {
     //    montantReduction = 0 ;
   // }

let TotalNetORtotalApresReduction = totalBrute - montantReduction ;


if (TotalNetORtotalApresReduction >= seuilLivraisonGratuite) {
    fraisLivraison = 0 ;
}
//else {
    
 //   fraisLivraison = 30 ;
//}

let TotalFinal = TotalNetORtotalApresReduction + fraisLivraison  ; 


totalBrute = + totalBrute.toFixed(2) ;
montantReduction = + montantReduction.toFixed(2);
TotalNetORtotalApresReduction = + TotalNetORtotalApresReduction.toFixed(2) ;

TotalFinal = + TotalFinal.toFixed(2) ;


let result = { totalBrute , montantReduction , TotalNetORtotalApresReduction  , fraisLivraison , TotalFinal } 

console.log(result);


///////////////////







const panier = [
  { nom: "T-shirt",  prix: 25.99, quantite: 2 },
  { nom: "Jean",     prix: 59.90, quantite: 1 },
  { nom: "Sneakers", prix: 89.00, quantite: 1 },
];

let promoCode = "SAVE10";
let codeUser = "SAVE10";

let fraisLivraison = 30;
let seuilLivraisonGratuite = 150;
 
let totalBrute = 0 ;

for (let i = 0 ; i < panier.length ; i++){
    let pro = panier[i] ;
    
    
    let produit = pro.prix * pro.quantite ;
    
    totalBrute = totalBrute + produit ;
   
}

let montantReduction = 0;

 if (codeUser === promoCode) {
         montantReduction = totalBrute * 10 / 100 ;
 }
  //  }else {
     //    montantReduction = 0 ;
   // }

let TotalNetORtotalApresReduction = totalBrute - montantReduction ;


if (TotalNetORtotalApresReduction >= seuilLivraisonGratuite) {
    fraisLivraison = 0 ;
}
//else {
    
 //   fraisLivraison = 30 ;
//}

let TotalFinal = TotalNetORtotalApresReduction + fraisLivraison  ; 


totalBrute = + totalBrute.toFixed(2) ;
montantReduction = + montantReduction.toFixed(2);
TotalNetORtotalApresReduction = + TotalNetORtotalApresReduction.toFixed(2) ;

TotalFinal = + TotalFinal.toFixed(2) ;


let result = { totalBrute , montantReduction , TotalNetORtotalApresReduction  , fraisLivraison , TotalFinal } 

console.log(result);


// autre exercice dyal ahmed 


let scores =[1450,2100,1820,990]; // Résultat attendu : 2100

let max = scores [0] ;


for (let i = 0 ; i < scores.length ; i++) {
    let sco = scores[i] ;
    
    if (sco > max) {
        max = sco ;
    }
    
        
    
}
console.log (max) ;






//6 Trouver la ville avec le plus haut score total

const users = [
  { id: 1, name: "Kamal", age: 22, city: "Marrakech", score: 45 },
  { id: 2, name: "Sami", age: 30, city: "Rabat", score: 72 },
  { id: 3, name: "Issam", age: 28, city: "Marrakech", score: 60 },
  { id: 4, name: "Oualid", age: 19, city: "Agadir", score: 33 },
  { id: 5, name: "Hassan", age: 33, city: "Casablanca", score: 80 },
  { id: 6, name: "Farah", age: 25, city: "Marrakech", score: 50 },
  { id: 7, name: "Salma", age: 40, city: "Rabat", score: 90 },
  { id: 8, name: "Hanae", age: 21, city: "Marrakech", score: 41 },
  { id: 9, name: "Ibrahim", age: 27, city: "Casablanca", score: 55 },
  { id: 10, name: "Jade", age: 24, city: "Agadir", score: 48 }
];

let result = {} ;



// 1. grouping + sum + count
for (let i = 0; i < users.length; i++) {
    let user = users [i] ; 
    let city = user.city
    let score = user.score


if(result[city] === undefined) {
    result[city] = score ;
}else {
    result[city] = result[city] + score ;
}
}


let max = users[0];

for (let city in result) {
    if (result[city].city > max.score ) {
        max = result[city] ;
    }
}


console.log(max.city); 




const panier = [
  { nom: "T-shirt",  prix: 25.99, quantite: 2 },
  { nom: "Jean",     prix: 59.90, quantite: 1 },
  { nom: "Sneakers", prix: 89.00, quantite: 1 },
];
//const reduction = 15; // 15%

//let result = {} ;


function calculerPanier(panier) {
let totalBrut = 0 ;
for (let i = 0; i < panier.length; i++) {
    let pro = panier [i] ; 

 let produits = pro.prix * pro.quantite ;

totalBrut = totalBrut + produits ;

}

let montantReduc  = totalBrut * 15 / 100 ;
let totalNet = totalBrut - montantReduc ;


totalBrut = + totalBrut.toFixed(2) ;

montantReduc = + montantReduc.toFixed(2);

totalNet = + totalNet.toFixed(2) ;

return { totalBrut , montantReduc , totalNet } ;
}
console.log(calculerPanier(panier ) );  




const panier = [
  { nom: "T-shirt",  prix: 25.99, quantite: 2 },
  { nom: "Jean",     prix: 59.90, quantite: 1 },
  { nom: "Sneakers", prix: 89.00, quantite: 1 },
];
//const reduction = 15; // 15%

//let result = {} ;


function calculerPanier(panier) {
let totalBrut = 0 ;
for (let i = 0; i < panier.length; i++) {
    let pro = panier [i] ; 

 let produits = pro.prix * pro.quantite ;

totalBrut = totalBrut + produits ;

}

let montantReduc  = totalBrut * 15 / 100 ;
let totalNet = totalBrut - montantReduc ;


totalBrut = + totalBrut.toFixed(2) ;

montantReduc = + montantReduc.toFixed(2);

totalNet = + totalNet.toFixed(2) ;

return { totalBrut , montantReduc , totalNet } ;
}
console.log(calculerPanier(panier ) );  



const panier = [
  { nom: "T-shirt",  prix: 25.99, quantite: 2 },
  { nom: "Jean",     prix: 59.90, quantite: 1 },
  { nom: "Sneakers", prix: 89.00, quantite: 1 },
];
const reduction = 15; // 15%


let result = {} ;

let totalBrut = 0 ;
for (let i = 0 ; i < panier.length ; i++) {
    let pan = panier [i] ;
    
    
    let produits = pan.prix * pan.quantite ;
     totalBrut = totalBrut + produits ;
}

let montantReduc  = totalBrut * 15 / 100 ;

let totalNet  = totalBrut - montantReduc ;

result = {
    totalBrut ,
     montantReduc ,
     totalNet 
} ;

totalBrut = +  totalBrut.toFixed(2) ;
montantReduc
totalNet 



console.log(result) ;





const panier = [
  { nom: "T-shirt",  prix: 25.99, quantite: 2 },
  { nom: "Jean",     prix: 59.90, quantite: 1 },
  { nom: "Sneakers", prix: 89.00, quantite: 1 },
];
const reduction = 15; // 15%


let result = {} ;

let totalBrut = 0 ;
for (let i = 0 ; i < panier.length ; i++) {
    let pan = panier [i] ;
    
    
    let produits = pan.prix * pan.quantite ;
     totalBrut = totalBrut + produits ;
}

let montantReduc  = totalBrut * 15 / 100 ;

let totalNet  = totalBrut - montantReduc ;

result = {
    totalBrut ,
     montantReduc ,
     totalNet 
} ;

totalBrut = +  totalBrut.toFixed(2) ;
montantReduc
totalNet 



console.log(result) ;   



const panier = [
  { nom: "T-shirt",  prix: 25.99, quantite: 2 },
  { nom: "Jean",     prix: 59.90, quantite: 1 },
  { nom: "Sneakers", prix: 89.00, quantite: 1 },
];
const reduction = 15; // 15%


let result = {} ;

let totalBrut = 0 ;
for (let i = 0 ; i < panier.length ; i++) {
    let pan = panier [i] ;
    
    
    let produits = pan.prix * pan.quantite ;
     totalBrut = totalBrut + produits ;
}

let montantReduc  = totalBrut * 15 / 100 ;

let totalNet  = totalBrut - montantReduc ;

result = {
    totalBrut ,
     montantReduc ,
     totalNet 
} ;

totalBrut = +  totalBrut.toFixed(2) ;
montantReduc
totalNet 



console.log(result) ;



const panier = [
  { id: 1, nom: "Product1", prix: 1000, quantite: 1 },
  { id: 2, nom: "Product2", prix: 1200.50, quantite: 2 },
  { id: 3, nom: "Product3", prix: 599.00, quantite: 3 },
  { id: 4, nom: "Product4", prix: 799.90, quantite: 3 },
];
// creer une fonction totalPanier  appliquer une reduction de 5% pour la somme par produit est superieur ou egal à 2000

function totalPanier ( panier , reduction) { 
    
    let totalPanier = 0 ;  //3erftha rassi 
    let result = {} ;
    
for (let i = 0 ; i < panier.length  ; i++ ) {
    
    let pan = panier [i] ;
    
    let Sommeproduit = pan.prix * pan.quantite  ; 
    if (Sommeproduit >= 2000) { 
    Sommeproduit =    Sommeproduit * ( 1 - reduction / 100 ); 
    }
    
    totalPanier = totalPanier + Sommeproduit  ;  
    
}

return { totalPanier }  




}
console.log (totalPanier(panier , 5)) ;  
