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


   public function getOwner()  // getters bach njibo ma3lomat
   {  //chkon malik 
      return $this->owner;
   }


   public function getBalance()  // getters bach njibo ma3lomat
   {   // che7al rasside 
      return $this->balance;
   }

   public function Deposit($amount)
   {  // deposit wach meblegh mojab ? zido 

      if ($amount > 0) {   //man9bloch mabelegh selbi     w mankhliwch account ywli na9es ila ida kan no3 account kayseme7 b decouvert
         $this->balance = $this->balance + $amount;   // ida3 khes y9bel ghir mablegh mojab 
      }
   }


   public function withdraw($amount)  // mayseme7ch b sa7eb aktar men rassid    
   {   // withdraw wach mojab w mayfotch rasid ne9so  
      if ($amount > 0 && $amount <= $this->balance) {     // makhasech yese7eb wla ykherej felos kter men rasid li 3endo f bank b7al 3ndo 200 may9derch ykherej 300      y3ni makayesem7ch b salib 


         $this->balance = $this->balance - $amount;
      }
   }

   //    balance = 1000
//    withdraw(300)
//    النتيجة = 700

   //     withdraw(1500)
//    العملية مرفوضة
//    balance تبقى = 1000

   // decouvert compte y9der ywsel lsalib b7ed mo3ayan   b7al balance 100  limite hewa 500   y3ni a9al rasid mesemo7 bih hewa -500  alors withdraw(400) balance 100 - withdraw 400  = -300 limit mesmo7   walakin withdraw (700)   balance (100) - withdraw (700) = -600  hya limite w mamsemo7ch w memno3 7it fat -500 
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
   // CurrentAccount teseme7 b sa7eb 7ta limit mo3ayan overdraft


   protected $limite;  // khes nzido property jdida ghir f CurrentAccount 


   public function __construct($owner, $balance, $limite)
   {
      parent::__construct($owner, $balance);  // khezen 
      $this->limite = $limite;
   }
   public function getAccountType()
   {
      return "current account ";
   }

   public function withdraw($amount)   // 3lch f CurrentAccount 3awed derna withdraw 7it f bank account 3ndna 9a3ida matne9esch t7t 0 walakin f CurrentAccount 9a3ida tbdlat t9der tene9es te7t 0 walakin matfotch limit alrs kan3awedo nktbo nefes method f child class w hada hewa Method Overriding.
   {
      if ($amount > 0) {
         $newBalance = $this->balance - $amount;    // t9der tes7eb kter men rasid walakin matkhlich rassid yene9es 3la -limite   // kan7esebo wach natija mesemo7a balance 1000 - amount 1200 li hya newbalance -200   

         if ($newBalance >= -$this->limite) {   // new balance -200 >= - limite hya -500 condition true y3ni alors neseme7o   ama ia new balance -600 mansem7och 7it -600 >= -500 false alrs manbedloch rassid 
            $this->balance = $newBalance; // this hya khezen balance f new 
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
// had exercice kan jani f examen w ma3erftloch hasmo dert w 7esboli prof ghalet daba rani ghadi ndwez rattrapage khesni darori valider oop daba w m3a makanfhmch ta mezyan francais kal9a mochkil w wakha derto 3rbya ma3reftch njaweb 3lih tini chi methode wla roadmap wla procuss li ntebe3 bach ay exercice kima kan t3tali nefehmo w n9ed njaweb 3lih 

// static ta hya khes tefhmha w dik ::parents 

// daba rak t3awni nta dakchi 3lch rani ne9der njaweb ama lokan ma3awntich maghan9derch njaweb w f ratrapage madich tkon m3aya nta y3ni khesnk t3tini chi method li ay exercice oop ne9der nekhedemo rasi 