<?php 

abstract class Document {


abstract public function render () ;
}

final class Invoice extends Document {


    protected $orderNumber ;
    protected $total ;
 public function __construct($orderNumber , $total) {
    $this ->orderNumber = $orderNumber ;
    $this ->total = $total ;
 }



 public function render () {
    return $this ->orderNumber ." ". $this ->total ;
 }

}

$doc = new Invoice( "ORD-0001 | " , 620) ;
echo $doc ->render() ;