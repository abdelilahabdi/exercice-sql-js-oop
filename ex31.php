<?php

//class animalll {


abstract class animalll {
private $nom ;
private $espece  ;
private $age  ;

private static $compteur = 0;


public function __construct ($nom , $espece , $age) {
   $this ->nom = $nom ;
   $this ->espece = $espece ;
   $this ->age = $age ;
   self::$compteur++ ;
}

public function setNom ($nom) {
   $this ->nom = $nom ;
}

public function getNom () {
    return $this ->nom ;
}


public function setEspece ($espece) {
   $this ->espece = $espece ;
}

public function getEspece () {
    return $this ->espece ;
}


public function setAge ($age) {

if ($age >= 0 && $age <= 100 ) {
   $this ->age = $age ;
}
}

public function getAge () {
    return $this ->age ;
}








public abstract function seDecrire() ;


public static function getNombreAnimaux() {
    
    //animalll::getNombreAnimaux();
 return self::$compteur ;
}

}

//class Mammifere extends animalll {

class Mammifere extends animalll implements Dressable {
 protected $habitat  ;

private $tourAppris  ;


 public function __construct ($nom , $espece , $age , $habitat , $tourAppris) {
    parent::__construct($nom , $espece , $age) ;
    $this ->habitat = $habitat ;

    $this ->tourAppris = $tourAppris ;
 }

 public function seDecrire () {
    return "je suis " ."". $this ->getNom() . "". " un " ."". $this ->getEspece() ."". " je vis en " ."". $this ->habitat ;
 }

  public function afficherTour () {
        return $this ->getNom() ."". " sait faire : " ."". $this ->tourAppris ;
    }

    public function setTourAppris ($tourAppris) {
        $this ->tourAppris = $tourAppris ;
    }
}

class Oiseau extends animalll {
    protected $envergure  ;


    public function __construct ($nom , $espece , $age , $envergure) {
        parent::__construct($nom, $espece , $age) ;
        $this ->envergure = $envergure ;

    }

    public function seDecrire () {
        return "je suis " ."". $this ->getNom() ."". " un " ."". $this ->getEspece() ."". " mon envergure est de " . "". $this ->envergure ."". " cm " ;
    }

    
}


interface Dressable  {

public function afficherTour()  ;


}

 
   
$m1 = new Mammifere("lion", "leo" ,10 , "Savane","Faire le mort");
$m1 ->setTourAppris("Faire le mort") ;
$m2 = new Mammifere("dauphin" , "cat" , 06 , "silva " , " sauter ") ;
$m2 ->setTourAppris("sauter");
$o1 = new Oiseau("perroquet" , "soro" , 9 , "dady" ) ;


$animax = [
    $m1 , $m2 , $o1
] ;

foreach ($animax as $akimal) {


echo $akimal ->seDecrire() ;
    echo "<br>" ;



    if ($akimal instanceof Dressable ) {  // derna instanceof 7it Mammifere kaytebe9 Dressable w oiseau makaytb9hach 
         echo $akimal ->afficherTour();
         echo "<br>" ;
    }
}

echo animalll::getNombreAnimaux() ;









