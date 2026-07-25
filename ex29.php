<?php

interface Notification {
 


 public function send($message);
}

class EmailNotification implements Notification {
 
// protected $message ;


// public function __construct ($message) {
//     $this ->message = $message ;
// }


public function send($message) {
    return "Email sent:" ."". $message ;
}


}

class SMSNotification implements Notification {
    // protected $message ;

    // public function __construct ($message) {
    //  $this ->message = $message ;

    // }

    public function send($message) {
        return "SMS sent: " ."". $message ;
    }
}


class PushNotification implements Notification {
    // protected $message ;

    // public function __construct ($message) {
    //  $this ->message = $message ;

    // }

    public function send($message) {
        return "Push notification sent : " ."". $message ;
    }
}


$nn = new EmailNotification() ;
echo $nn ->send("hello") ;

echo "<br>" ;

$nn = new SMSNotification() ;
echo $nn ->send("hello") ;

echo "<br>" ;

$nn = new PushNotification() ;
echo $nn ->send("hello") ; 


