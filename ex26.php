<?php

class Shape {

  public function calculateArea () {
         return " clacul area " ;
  }
}


class Rectangle extends Shape {
      
protected $length ;
protected $width ;
 

public function __construct ($length , $width) {
    $this ->length = $length ;
    $this ->width = $width ;
}
 public function calculateArea () {
     return "Rectangle Area : " ."". $this ->length * $this ->width ;
 }
}

class Circle extends Shape {

protected $p = 3.14 ;
protected $radius ;

public function __construct ($p , $radius) {
    $this ->p = $p ;
    $this ->radius = $radius ;
}
   public function calculateArea () {
    return "Circle Area : " ."". $this ->p * $this ->radius * $this ->radius ;
   }
}

class Triangle extends Shape {

protected $Base ;
protected $Height ;

public function __construct ($Base , $Height) {
    $this ->Base = $Base ;
    $this ->Height = $Height ;
}
  public function calculateArea () {
      return "Triangle Area : " ."". $this ->Base * $this->Height / 2 ;
  }
}

$s = new Rectangle (5 , 3 ) ;
echo $s ->calculateArea() ;
echo "<br>" ;

$s = new Circle(3.14 , 6 ) ;
echo $s ->calculateArea() ;
echo "<br>" ;

$s = new Triangle(6 , 9 );
echo $s ->calculateArea() ;
