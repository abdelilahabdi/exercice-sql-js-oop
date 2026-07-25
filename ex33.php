<?php

class Anibal {

//private $nom  ;

protected $nom ;
public function __construct ($nom) {
    $this ->nom = $nom ;

}

// public function setNom ($nom){
//     $this ->nom = $nom ;
// }

// public function getNom () {
//     return $this ->nom ;
// }

public function parler () {
    echo " parler et sound animale " ;
}
}

class chien extends Anibal {

   public function parler () {
    return $this ->nom ."". " dit : Wouaf " ;

   }
}

$n = new chien("Rex") ;
echo $n ->parler() ;