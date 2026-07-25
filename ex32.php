<?php

class Vehiculeee {

 private $marque ;

 private $modele ;

 private $prixJour ;  


 public function __construct ($marqe , $modele , $prixJour) {
    $this ->marque = $marqe ;
    $this ->modele = $modele ;
    $this ->prixJour = $prixJour ;
 }


 public function setMarque ($marque) {
    $this ->marque = $marque ;
 }

 public function getMarque () {
    return $this ->marque ;
 }


 public function setModele ($modele) {
    $this ->modele = $modele ;
 }

 public function getModele () {
    return $this ->modele ;
 }


 public function setPrixJour ($prixJour) {
    $this ->prixJour = $prixJour ;
 }

 public function getPrixJour () {
    return $this ->prixJour ;
 }


 public function coutLocation($jours) {
     return    $this ->getPrixJour() * $jours ;
 }


 public function description () {
    echo "description vehicule" ;
 }


}

class Voiture extends Vehiculeee {
    protected $nbPortes ;

    public function __construct ($marque , $modele , $prixJour , $nbPortes) {
        parent::__construct($marque , $modele , $prixJour ) ;
        $this ->nbPortes = $nbPortes ;
    }

    
    public function description()
    {
        return  $this ->getMarque() ."". $this ->getModele() ."". "-" ."". $this ->getPrixJour() ." MAD/jour   | " . $this ->nbPortes ;
    }
}


class Moto extends Vehiculeee {

     protected $cylindree  ;

    public function __construct ($marque , $modele , $prixJour , $cylindree ) {
        parent::__construct($marque , $modele , $prixJour ) ;
        $this ->cylindree  = $cylindree  ;
    }


    
    public function description()
    {
        return parent::description();
    }
}

$v = new Voiture( " Dacia " , " Logan ", 250 , 4 ) ;
echo $v ->description () ;

echo "<br>" ;

echo $v ->coutLocation ( 3 ) . " MAD " ; 