<?php

class car
{
    public $brand;
    public $year;


    public function __construct($brand, $year)
    {
        $this->brand = $brand;
        $this->year = $year;


    }
}

$c1 = new car("bmw", 2024);

echo $c1->brand;
echo $c1->year ;