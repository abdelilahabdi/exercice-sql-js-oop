<?php
class Product {
    private $name ;

    private $price ; 
    private $stock ;

    public function __construct ($name , $price , $stock) {
        $this ->name = $name ;
        $this ->price = $price ;
        $this ->stock = $stock ;
    }

    public function getName () {
        return $this->name ;
    }


    public function getPrice () {
        return $this->price ;
    }


    public function getStock () {
        return $this->stock ;
    }


    public function reserve ($qty) {
        if ($qty > 0 && $this->stock >= $qty ) {
            $this ->stock = $this ->stock - $qty ;
        }
    }

    public function release($qty){
  
    if ($qty > 0 ) {
        $this ->stock = $this ->stock + $qty ;
    }
    }
}


class OrderLine {
    private $product ;
    private $qty ;



    public function __construct ($product , $qty) {
        $this ->product = $product ;
        $this ->qty = $qty ;
    }


    public function getProduct () {
        return $this->product ;
    }


    public function getQty () {
        return $this ->qty ;
    }


    public function getLineTotal() {
    return   $this->product ->getPrice()  * $this ->qty ;
    }
}

$p = new Product("hp" , 1250 , 5) ;  // $p hewa object 
//echo $p ->getName() ;
//echo $p ->getPrice() ;
//echo $p ->reserve(3) ;
//echo $p ->release(3) ;
 //$p ->reserve(3) ;
 //$p ->release(3) ;
//echo $p ->getStock() ;


$cc = new OrderLine($p , 2) ;
echo $cc ->getLineTotal() ;


//Class = مخطط
//Object = حاجة حقيقية خرجات من هاد المخطط







//