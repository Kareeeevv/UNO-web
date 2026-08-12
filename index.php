<?php
    
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>UNO web</title>

    <link rel="stylesheet" href="./styles.css">
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Zen+Dots&display=swap');
    </style>
</head>
<body>
    <div id="main">
        <div class="basic_green"></div>
        <div id="body">
            <div id="eating_sums" class="main_element">
                <h2>Sumatorias</h2>
                <ul id="sums">
                    <li class="victim">
                        <span>0</span>
                        <button class="add2">+2</button>
                        <button class="add4">+4</button>
                        <button class="add6">+6</button>
                        <button class="add10">+10</button>
                        <button class="add_reset">Reset</button>
                    </li>
                    <li class="victim">
                        <span>0</span>
                        <button class="add2">+2</button>
                        <button class="add4">+4</button>
                        <button class="add6">+6</button>
                        <button class="add10">+10</button>
                        <button class="add_reset">Reset</button>
                    </li>
                    <li class="victim">
                        <span>0</span>
                        <button class="add2">+2</button>
                        <button class="add4">+4</button>
                        <button class="add6">+6</button>
                        <button class="add10">+10</button>
                        <button class="add_reset">Reset</button>
                    </li>
                    <li class="victim">
                        <span>0</span>
                        <button class="add2">+2</button>
                        <button class="add4">+4</button>
                        <button class="add6">+6</button>
                        <button class="add10">+10</button>
                        <button class="add_reset">Reset</button>
                    </li>
                    <button id="reset_all">Reset All</button>
                </ul>
                
                <div class="basic_crimson"></div>
            </div>
            <div id="card_acceleration" class="main_element">
                <h2>Aceleración</h2>
                <span id="acceleration">1</span>
                <button class="add">+</button>
            </div>
            <div id="card_counter" class="main_element">
                <h2>Conteo de jugada</h2>
                <span id="counter">0</span>
                <button class="add">+</button>
            </div>
        </div>
    </div>

    <script type="module" src="./script.js"></script>
</body>
</html>