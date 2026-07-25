<?php
//Classe abstraite BankAccount avec $owner, $balance, et méthode abstraite getAccountType().

//Ajoutez les méthodes deposit($amount) et withdraw($amount) ainsi que des getters. Protégez le solde : refusez les montants négatifs et les découverts non autorisés.
// Créez les classes SavingsAccount et CurrentAccount, toutes deux héritant de BankAccount.
// Surchargez getAccountType() dans chaque sous-classe. Surchargez également withdraw() dans CurrentAccount pour autoriser le découvert jusqu'à la limite fixée.


// Surchargez = Method overriding

//withdraw mokhtalfa f CurrentAccount =  Overriding + polymorphism
// limite =  Property jdida f CurrentAccount
abstract class BankAccount  // 7it mabghinach nsawebo object men bankaccount direct 
{
   protected $owner; // malik dyal 7isab    
   protected $balance;   // rassid    // balance makhasech ay wa7ed ybedelo men bra b7al haka $account->balance = -50000; dakchi 3ch derna protected    walakin CurrentAccount t9der tsete3mel $this->balance dakhil method dyalha 

   //3lach protected mohima maymknch nweslo liha men bra class   w CurrentAccount te9der teste3melha dakhel  withdraw dyalha  ama ila derna CurrentAccount private maghadich t9der dir $this->balance 




   public function __construct($owner, $balance)
   {
      $this->owner = $owner;


      // blast   $this->balance = $balance; 7it ghadi y9bel balance negatif men construct khes t7emi 7ta rassid li kaydekhel f bdya  y9ed ytbe3 b7al haka   $acc1 = new SavingsAccount("ahmed", -500);
      if ($balance >= 0) {
         $this->balance = $balance;
      } else {
         $this->balance = 0;
      }
   }


   public function getOwner()  
   {  //chkon malik 
      return $this->owner;
   }


   public function getBalance()  
   {   // che7al rasside 
      return $this->balance;
   }

   public function Deposit($amount)
   {  

      if ($amount > 0) {  
         $this->balance = $this->balance + $amount;   
      }
   }


   public function withdraw($amount)  
   {   
      if ($amount > 0 && $amount <= $this->balance) {     

         $this->balance = $this->balance - $amount;
      }
   }



      abstract public function getAccountType();    // child class hya li ghadi te7eded no3     kul no3 7issab ghadi yktebeha btari9to     Abstract method + Overriding

}

// overriding
class SavingsAccount extends BankAccount  //compte dyal 2idikhar 
{
   public function getAccountType()
   {
      return "saving accounts ";
   }
}


// overriding
// mayseme7ch b rasid silbi     w yesme7 b rasid selbi 7ta limite 
class CurrentAccount extends BankAccount   // 7isab jari    CurrentAccount fa9at mesmo7 lih ydekhel lsalib 7ta limit mo3ayan
{
   


   protected $limite; 


   public function __construct($owner, $balance, $limite)
   {
      parent::__construct($owner, $balance);  // khezen 
      $this->limite = $limite;
   }
   public function getAccountType()
   {
      return "current account ";
   }

   public function withdraw($amount)   
   {
      if ($amount > 0) {
         $newBalance = $this->balance - $amount;    

         if ($newBalance >= -$this->limite) {   
            $this->balance = $newBalance; 
         }
      }
   }
}


$acc1 = new SavingsAccount("ahmed", 2000);
//$acc1 ->getAccountType() ;
echo $acc1->getAccountType();
echo "<br>";
echo $acc1->getOwner();
echo "<br>";
echo $acc1->getBalance();
$current = new CurrentAccount("ali", 1000, 500);  //owner ali  balance 1000   limite 500      1000 - 1200 = -200   aprres wihdraw 400 y3ti -600 y3ni false ytbe3 gha -200 
//$acc2 ->getAccountType();
echo "<br>";
$current->withdraw(1200);
$current->withdraw(400);
echo $current->getBalance();
//echo $acc2->getAccountType();