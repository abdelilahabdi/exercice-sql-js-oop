<?php

class Vehicule {
    protected $marque ;
    protected $modele ;
    private $prixJour ;




    public function __construct ($marque , $modele , $prixJour) {
        $this ->marque = $marque ;
        $this ->modele = $modele ;
        $this ->prixJour = $prixJour ;

    }
   public function setMarque ($marque){
  $this ->marque = $marque ;

   }

   public function getMarque (){
    return $this ->marque ;
  
   }

   public function setModele ($modele){
  $this ->modele = $modele ;

   }

   public function getModele (){
    return $this ->modele ;
  
   }

   public function setPrixJour ($prixJour){
  $this ->prixJour = $prixJour ;

   }

   public function getPrixJour (){
    return $this ->prixJour ;
  
   }


   public function coutLocation ($jours) {
       echo "coutLocation" ;
   }

   public function description () {
      echo "description" ;
   }


}


class Voiture extends Vehicule {

}

class Moto extends Vehicule {

}