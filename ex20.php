<?php

class Productt {
    private $name ;
    private $price ;
    private $quantity ;

    public function __construct ($name , $price , $quantity) {
          $this ->name = $name ;
          $this ->price = $price ;
          $this ->quantity = $quantity ;


    }

    public function getTotalValue () {
        echo $this ->price * $this ->quantity ;
    }
}


$pr = new Productt("ali" , 3 , 2) ;
$pr ->getTotalValue() ;