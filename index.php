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

    <script type="module" src="./sumsListeners.js"></script>
</head>
<body>
    <div id="main">
        <div class="basic_green"></div>
        <div id="body">
            <div id="eating_sums" class="main_element">
                <h2>Sumatorias</h2>
                <ul id="sums">
                    
                    <button id="reset_all">Reset All</button>
                </ul>
                
                <div class="basic_crimson"></div>
            </div>
            <div id="general_stats" class="main_element">
                <span id="players">Cantidad de jugadores:
                    <input maxlength="1" type="number">
                    <button>✅</button>
                </span>
                <span id="actual_round">Ronda actual: 1</span>
                <span id="actual_play">Jugada actual: 1 / X</span>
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