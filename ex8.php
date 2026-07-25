<?php

class Book {

 private $name ;
 private $year ;

 private $lauteur ;


 public function __construct ($name , $year , $lauteur) {
   $this ->name = $name ;
   $this ->year = $year ;
   $this ->lauteur = $lauteur ;
 }


 public function setName ($name) {
    $this -> name = $name ;
 }

 public function getName () {
    return $this ->name ;
 }


  public function setYear ($year) {
    $this -> year = $year ;
 }

 public function getYear () {
    return $this ->year ;
 }



 public function setLauteur ($lauteur) {
    $this -> lauteur = $lauteur ;
 }

 public function getLauteur () {
    return $this ->lauteur ;
 }


 public function lear () {
    echo "working" ;
 }
}

class livre extends Book {
     public function lear () {
        echo "coding" ;
     }
}

class classrom extends Book {
    public function lear () {
        echo "francais" ;
    }
}


$b = new livre("abdel",2011 , "mohammed") ;
$b ->setName("ahmed") ;
echo $b ->getName() ;

echo "<br>" ;

$ba1 = new livre("said",2000 , "samir") ;
$ba2 = new classrom("jass",1998 , "ali") ;
$ba1 ->lear() ;
echo "<br>" ;
$ba2 ->lear() ;




