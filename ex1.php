<?php

class BankAccount {
    private $balance ;

    

    public function setBalance ($balance) {
        $this ->balance = $balance ;
    }

    public function getBalance () {
        return $this ->balance ;
    }
}


//$account = new BankAccount() ;
//$account ->setBalance(5000) ;
//echo $account ->getBalance() ;  //return 