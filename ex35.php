<?php

class CompteBancairer {
    private $titulaire ;
    private $solde ;
    private $iban ;


    public function __construct ($titulaire , $solde , $iban ) {
    //   $this ->titulaire = $titulaire ;
    //   $this ->solde = $solde ;
    //   $this ->iban = $iban ;

        $this->setTitulaire($titulaire);
        $this->setSolde($solde);
        $this->setIban($iban);
    }

    public function setTitulaire ($titulaire) {
      // $this ->titulaire  = $titulaire ;
      $this->titulaire = ucwords(strtolower($titulaire));
    }

    public function getTitulaire () {
        return $this ->titulaire ;
    }


    public function setSolde ($solde) {

    if ($solde < 0) {
            throw new InvalidArgumentException("Le solde ne peut pas être négatif.");
        }

        $this->solde = $solde;

    //     if ($solde >= 0) {
    //    $this ->solde  = $solde ;
    //     }
    //      throw new InvalidArgumentException("Le solde ne peut pas être négatif.");
    }

    public function getSolde () {
        return $this ->solde ;
    }


    public function setIban ($iban) {
       $this ->iban  = $iban ;
    }

    public function getIban () {
        return $this ->iban ;
    }

    public function deposer ($montant) {
      return $this ->solde = $this ->solde + $montant ;
    }

      public function retirer ($montant) {
      return $this ->solde = $this ->solde - $montant ;
    }

    public function __toString() {
        return " Compte " . "" . $this->iban . "" .  $this->titulaire . "" . $this->solde . " MAD";
    }
}

$co = new CompteBancairer(" abdelilah " , 9000 , " BA8778C ") ;
echo $co ->deposer(785) ;
echo "<br>" ;
echo $co ->__toString () ;