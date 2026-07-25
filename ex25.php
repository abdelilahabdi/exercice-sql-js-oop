<?php

class User {
    private $username ;
    private $password ;




    public function __construct ($username , $password ) {
          $this ->username = $username ;
          $this ->password = $password ;
         

    }

    
    public function setUsername ($username) {
         $this ->username = $username ;
    }

    public function getUsername () {
      return $this ->username ;
    }

    public function setPassword ($password) {
          $this ->password = $password ;
    }

    public function checkPasswordLength () {
       if (strlen($this ->password) < 6) {
        return "Password too short." ;
       }
    }
}

$u = new User("abdel" ,"abd");
echo $u ->checkPasswordLength() ;