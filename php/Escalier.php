<?php
function draw_stairs($n){
    for ($i=0; $i < ($n); $i++) { 
        $table[] =  str_repeat(" ", $i)  . "I";

        # code...
    }
return implode("\n", $table );
}
var_dump(draw_stairs(3));