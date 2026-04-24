<?php

// function square_sum(array $numbers): int
// {
//     for ($i = 0; $i < count($numbers); $i++) {
//         $carrer = pow(...$numbers[$i],2);
//     }
//     return $carrer;
// }


function square_sum(array $numbers): int
{
    $somme = 0; // On initialise un accumulateur
    
    foreach ($numbers as $n) {
        $somme += $n ** 2; // On ajoute le carré de chaque nombre à la somme
    }
    
    return $somme;
}
