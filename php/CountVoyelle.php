<!-- <?php

// function getCount(string $str): int
// {
//     $voyelle = 'aeiou';
//     $table = explode(' ', $str);
//     $res = [];
//     $counter = 0;
//     for ($i = 0; $i < count($table); $i++) {
//         if ($table[$i].include($voyelle)  ) {
//             $res[] = array_push($res, $table[$i]);
//             $counter = count($res);
//         } else {
//             echo "pas bon pas bon";
//         }
//         }
//         return (int) $counter - 1;
//         }
// var_dump(getCount("aeiou"));
?> -->
<?php
function getCount(string $str): int
{
    $voyelles = 'aeiou';
    $counter = 0;

    $caracteres = str_split($str);

    foreach ($caracteres as $lettre) {
        if (str_contains($voyelles, $lettre)) {
            $counter++;
        }
    }

    return $counter;
}

var_dump(getCount("aeiou"));
?>
