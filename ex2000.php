<!-- Create the following classes:

1. Class Product

Properties:

id
name
price

Methods:

Constructor
displayInfo() -->



<!-- Créez une classe ElectronicProduct qui hérite de Product.

Ajoutez un nouvel attribut :

warranty (en mois)

Redéfinissez la méthode displayInfo() afin d'afficher également la durée de la garantie. -->

<?php

class product {
    protected $id ;
    protected $name ;
    protected $price ;

    public function __construct ($id, $name , $price) {
        $this ->id = $id ;
        $this ->name = $name ;
        $this ->price = $price ;
    }

    public function displayInfo () {
     echo "info" ;
    }


}

class ElectronicProduct extends product {
    protected $warranty ;

    public function __construct ($id , $name , $price , $warranty) {
        parent::__construct($id ,$name  , $price ) ;
        $this ->warranty = $warranty ;
    }

    public function displayInfo () {
        return "id : " ."". $this ->id ."". "name : " ."". $this ->name ."". "price :" ."". $this ->price ."". "warranty :" ."". $this ->warranty ;
    }
}


$pr = new ElectronicProduct (1 , " abdelilah " , 9000 , 5 ) ;
echo $pr ->displayInfo () ;