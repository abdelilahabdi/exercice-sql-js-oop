<?php

class Vehiclee {


 public function move () {
    return "move" ;
 }
}

class carr extends Vehiclee {

    public function move () {
        return "The car is driving." ;
    }


}

class Bike extends Vehiclee {

    public function move () {
        return "The bike is riding." ;
    }


}

class boat extends Vehiclee {

    public function move () {
        return "The Boat is sailing." ;
    }


}


$v = new carr () ;
echo $v ->move() ;
echo "<br>";
$v = new Bike () ;
echo $v ->move() ;
echo "<br>";
$v = new boat () ;
echo $v ->move() ;