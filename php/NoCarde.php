<?php
  
function maps(array $arr): array{
for ($i=0; $i <count($arr) ; $i++) { 
    $verify = $arr[$i];
    $res[] = $verify * 2;
}
return $res;
}
print_r(maps([1,2,3]));