<?php

class BankAccountt {
    private $owner ;
    private $balance ;


    public function __construct ($owner , $balance ) {
          $this ->owner = $owner ;
          $this ->balance = $balance ;
         

    }

    public function deposit ($amount) {
              $this ->balance = $this ->balance + $amount ;

         return " successful " ;
    }

    public function withdraw($amount) {
             $this ->balance = $this ->balance - $amount ;
           return " successful " ;
    }

    public function showBalance () {
             return   $this->balance ;
    }
}

$ba = new BankAccountt("abdi" , 100) ;
echo $ba ->deposit(10) ;
echo $ba ->withdraw(5);
echo $ba ->showBalance() ;
