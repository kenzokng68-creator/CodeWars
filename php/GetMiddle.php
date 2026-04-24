<?php
// function getMiddle($text) {
//     $res = (array) $text;
//     $count = count($res);
//     $middle = intval($count / 2);

//     if ($count % 2 === 0) {
//         // even number of elements: return two middle elements
//         return array_slice($res, $middle - 1, 2);
//     } else {
//         // odd number of elements: return single middle element
//         return array_slice($res, $middle, 1);
//     }
// }

function getMiddle($text) {
    $res = (array) $text;
    $count = count($res);
    $middle = intval($count / 2);

    if ($count % 2 === 0) {
        
        return array_slice($res, $middle - 1, 2);
    } else {
        return array_slice($res, $middle, 1);
    }
}

