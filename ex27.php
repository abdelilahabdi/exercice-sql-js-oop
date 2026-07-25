<?php 

class PaymentMethod {

protected $amount ;

public function pay($amount) {
    return $amount ;
}



}

class CreditCardPayment extends PaymentMethod {
    


 public function __construct ($amount) {
    $this ->amount = $amount ;
 }
public function pay($amount) {
 return "Paid " ."". $amount ."". " using Credit Card" ;
}
}


class PayPalPayment extends PaymentMethod {

 public function __construct ($amount) {
    $this ->amount = $amount ;
 }


    public function pay ($amount ) {
    return "Paid " ."". $amount ."". " using PayPal" ;
    }
}


class CashPayment extends PaymentMethod {

 public function __construct ($amount) {
    $this ->amount = $amount ;
 }


    public function pay ($amount ) {
        return "Paid " ."". $amount ."". " using Cash" ;
    }
}


$pp = new CreditCardPayment(200);
echo $pp ->pay(200) ;

echo "<br>" ;

$pp = new PayPalPayment(200) ;
echo $pp ->pay(200) ;

echo "<br>" ;

$pp = new CashPayment(200) ;
echo $pp ->pay(200) ;

echo "<br>" ;
