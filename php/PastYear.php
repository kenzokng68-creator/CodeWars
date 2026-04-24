<?php

  
// function centuryFromYear(int $year): int{
//     $year = (string) $year;
//   if($year[-1] == 0){
// return (int) $res = substr( $year , 0, 2);
//   } 
//   else{
//     $re = substr($year, 0, 2);
//     (int) $re;
//     $res = $re + 1;
//   }
//   return (int) $res;
// }

function centuryFromYear(int $year): int {
    if ($year <= 100) return 1;

    $units = $year % 100; // Récupère les deux derniers chiffres
    $base = (int) ($year / 100); // Récupère tout ce qui est avant

    return ($units === 0) ? $base : $base + 1;
}
