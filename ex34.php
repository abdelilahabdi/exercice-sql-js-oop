<?php

abstract class Bibliothequer {
    private $name ;
    private $capacity ;


    public function __construct ($name , $capacity) {
        $this ->name = $name ;
        $this ->capacity = $capacity ;
    }

    public function setName ($name) {
        $this ->name = $name ;
    }

    public function getName () {
        return $this ->name ;
    }

    public function setCapacity ($capacity) {
        $this ->capacity = $capacity ;
    }

    public function getCapacity () {
        return $this ->capacity ;
    }


    public abstract function getInfo () ;



}



class Managerr extends Bibliothequer {
    protected $salaire ;

    public function __construct ($name , $capacity ,$salaire  ) {
        parent::__construct ($name , $capacity) ;
        $this ->salaire = $salaire ;
    }

    public function getInfo () {
        return " Name : " ."". $this ->getName() . "" . " Capacity : " ."". $this ->getCapacity() ."". " Salaire : " ."". $this ->salaire ;

    }



}


$bb = new Managerr(" Abdelilah " , 18 , 9000) ;
echo $bb ->getInfo() ;