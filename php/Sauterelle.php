<?php

function summation(int $n): int {
  $res = [];
  for ($i=1; $i <= $n ; $i++) {
 array_push( $res, $i );
$verify = array_sum( $res );
  }
  return $verify;
}
var_dump(summation(2));