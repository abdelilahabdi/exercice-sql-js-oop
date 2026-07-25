<?php

abstract class LibraryItem {

protected $id ;
protected $title ;
protected $available ;

public function __construct ($id , $title , $available) {
    $this ->id = $id ;
    $this->title = $title;
        $this->available = $available;
}

public function borrow () {  //hna teselef book y3ni makanch
    if ($this ->available  ) {
        $this ->available = false ;
    }
    else {
        echo "makanch book" ;
    }
}

public function returnItem () {
    if ($this ->available  ) {
        $this ->available = true ;
    }
    else {
        echo "kayen book" ;
    }
}

abstract public function getInfo();
}



class Book extends LibraryItem {

    protected $author;

    public function __construct($id, $title, $available, $author) {

        parent::__construct($id, $title, $available);

        $this->author = $author;
    }

    public function getInfo() {

        if ($this->available) {
            $status = "Available";
        } else {
            $status = "Borrowed";
        }

        return
        "Book <br>" .
        "Title : " . $this->title . "<br>" .
        "Author : " . $this->author . "<br>" .
        "Status : " . $status;
    }
}

$book = new Book(1, "Clean Code", true, "Robert Martin");

echo $book->getInfo();

echo "<hr>";

$book->borrow();

echo $book->getInfo();