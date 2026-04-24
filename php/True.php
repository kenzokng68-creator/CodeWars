<?php

function countSheep($arr)
{
    $res = [];

   for ($i=0; $i <count($arr) ; $i++) {
    $verify = $arr[$i];
    if ($verify === true) {
        array_push( $res, $arr[$i] );
    }
   }
   return count( $res );
}