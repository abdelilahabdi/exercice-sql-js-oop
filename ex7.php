<?php

class Employee {

    public function work() {
        echo "Working";
    }

}

class Developer extends Employee {

    public function work() {
        echo "Coding";
    }

}

class Designer extends Employee {

    public function work() {
        echo "Designing";
    }

}


 $em1 =   new Developer();
  $em2 =  new Designer() ;

  $em1 ->work() ; 
  echo "<br>" ;
  $em2 ->work() ;

