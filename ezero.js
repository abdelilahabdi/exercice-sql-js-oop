// array => object

console.log (typeof [10,5,20]);
console.log (typeof ["os","hk","sa"]);

//object
//smya student w age w blad dyalo 
console.log (typeof {name : 'oussama' , age : 15 , country : "eg"});   //Object w no3 dyalo object   key value haja w 7dah 9ima dyalo
 // true false boolean value yes no  


// var 

var user  = "oussama" ;
var age = 25;
console.log (user);

console.log (age); 

// var  let const 

var a = 1 ;
console.log (a);


console.log (10 == "10"); //compare value only
  console.log (10 === "10"); //compare value + type hna false 7it w7da string w7da number
  console.log (10 != "10"); //not equal

  console.log (10 !== "10"); //true


  // if  
  // else if
  // else    
    // if (condition) {
  //  block of code
  //}

    let price = 100 ;
    let discount = true ;
    let discountAmount = 30 ;

    if (discount === true) {
  price = price - discountAmount ;  
    }
    console.log(price);  // 70 













       let price = 100 ;
    let discount = false ;
    let discountAmount = 30 ;
    let country = eg ;
    if (discount === true) {
  price = price - discountAmount ;  
    }

    else if (country === eg ){
     price = price - discountAmount ;  
    
    }
    console.log(price);   


    let theName = "ahmed";
    let theGender = "Male";
    let theAge = 30 ;

    if (theGender === "Male"){
        console.log ("mr");
    } 
    else {
        console.log ("mrs");
    }

    // condition ? if true : if false

    theGender === "Male" ? console.log("mr") : console.log("mrs"); 


    // arrays 
    // create arrays [two methods] new array() + []
    // acces arrays elements
    // nested arrays
    // change arrays elements
    // check for array   array.isArray(arr);


     let myFriend = ["ahmed", "mohamed" , "sayed"  ]
     console.log (myFriend.length); //3


     //for  loop
     
     for (let i = 0 ; i < 10 ; i++ ){
        console.log ([i]);
     }



     let myFriend = ["ahmed" , "oussama" , "sayed" , "ali" , "amira"];
     console.log (myFriend);