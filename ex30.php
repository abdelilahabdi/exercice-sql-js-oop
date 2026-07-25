<?php

class Person {
    protected $name  ;
    protected $age ;


    public function __construct ($name , $age ) {
        $this ->name = $name ;
        $this ->age = $age ;
    }


    public function introduce () {
        echo "introduce" ;
    }
}

class Teacher extends Person {
   
  protected $subject ;

  public function __construct ($name , $age , $subject ) {
    parent::__construct ($name , $age ) ;
    $this ->subject = $subject ;
  }

  public function introduce () {
        return "hello my name is " ."". $this ->name ."". "and I teach " ."". $this ->subject ;
    }

 
}


class Studenttt extends Person {
    protected $className ;


    public function __construct ($name , $age , $className) {
        parent::__construct ($name , $age) ;
        $this ->className = $className ;
    }


    public function introduce () {
        return "hello my name is " ."". $this ->name ."". "study in Codefather " ."". $this ->className ;
    }
    
    
}


$aa = new Teacher("sara " , 20 , "PHP") ;
echo $aa ->introduce() ;

echo "<br>" ;

$aa = new Studenttt("leo " , 33 , "A") ;
echo $aa ->introduce() ;