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

$employees = [
    new Developer(),
    new Designer()
];

foreach ($employees as $employee) {
    $employee->work();
    echo "<br>";
}