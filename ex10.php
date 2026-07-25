<?php
abstract class Animal {

    abstract public function makeSound();

}

// class Dog extends Animal {

//     public function makeSound() {
//         echo "Woof";
//     }

// }

$d = new Dog();

$d->makeSound();