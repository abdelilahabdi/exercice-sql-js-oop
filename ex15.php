<?php 

class Customer  {
    private $name ;
    private $email ;


    public function getName () {
        return $this->name ;
    }


    public function getEmail () {
        return $this ->email ;
    }


    public function __construct ($name , $email) {
        $this ->name = $name ;

        if (strpos($email,"@" ) ) { // !== false)
               $this ->email = $email ;
        }
        
    }
}

$cu = new Customer("said" , "abdel@gmail.com") ;
echo $cu ->getEmail() ;