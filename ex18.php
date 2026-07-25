<?php

class order {

private $customer ;
private $lines = [];

private $status = "NEW" ;

private static $nextNumber = 1 ;


private $number ;

public function __construct ($customer , $lines  ) {
    $this ->customer = $customer ;
    $this ->lines = $lines ;
    
    $this ->number = self::generateNumber() ;

}

public static function generateNumber () {
     $number = "ord" . self::generateNumber() ;

     self::$nextNumber++;

        return $number;
}


public function addLine($p, $qty) {

}


public function getTotal() {
    
}

}

//private static $nextNumber = 1;
//nextNumber = 1
//create 1 object new Order(...)  constructor kaykhdem  kay3yet 3la self::generateNumber();  dakhilha $number = "ORD-" . self::$nextNumber;     
// katwli ORD-1   men be3ed self::$nextNumber++; katwli   nextNumber = 2   men be3ed return $number;  katreje3 ORD-1 
// constructor kaykhezenha hna $this->number = self::generateNumber(); y3ni $this->number = ORD-1
// 2 order  kaywli nextNumber = 2  katweled ORD-2 menbe3ed nextNumber = 3 
//3 order katweled ORD-3  
// resultat 
//Order 1
// number = ORD-1

// Order 2
// number = ORD-2

// Order 3
// number = ORD-3




