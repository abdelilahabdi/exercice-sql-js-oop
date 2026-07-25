<?php

class OrderLine {
    private $product =1;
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
    return  $this ->product * $this ->qty ;
    }
}


$cc = new OrderLine(3 , 2) ;
echo $cc ->getLineTotal() ;