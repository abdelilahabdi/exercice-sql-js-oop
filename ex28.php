<?php


abstract class Employeeee {




abstract public function calculateSalary () ;
}



class FullTimeEmployee extends Employeeee {


protected $salary ;

public function __construct ($salary) {
   $this ->salary = $salary ;
}
 public function calculateSalary () {
    return "Full-time salary: " ."". $this ->salary ;
}

  
}

class PartTimeEmployee extends Employeeee {

protected $hours  ;
protected $price ;

public function __construct ($hours , $price) {
    $this ->hours = $hours ;
    $this ->price = $price ;
}

public function calculateSalary () {
    return "Part-time salary: " ."". $this ->hours * $this ->price ;
}
}


$pp = new FullTimeEmployee(7000) ;
echo $pp ->calculateSalary() ;
echo "<br>" ;
$pp = new PartTimeEmployee(40 , 80) ;
echo $pp ->calculateSalary () ;
