<?php

class Animall {

public function makeSound () {
    echo "makeSound" ;
}
}

class dog extends Animall {

public function makeSound () {
   echo "Dog : woof" ;
}
}

class cat extends Animall {
    public function makeSound () {
           echo "Cat: Meow" ;
}
}

class cow extends Animall {
    public function makeSound () {
        echo "Cow: Moo" ;
}
}

$ss = new dog() ;
$ss ->makeSound() ;
echo "<br>";
$ss = new cat() ;
$ss ->makeSound() ;
echo "<br>";   
$ss = new cow() ;
$ss ->makeSound() ;