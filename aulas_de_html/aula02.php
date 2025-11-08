<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Estruturas de Seleção e Repetição em PHP</title>
</head>
<body>
    <?php
        echo "<h3>Estrutura de Seleção IF/ELSE/ELSEIF</h3>";
        $a = 6.9;
        $b = 7.1;

        if($a > $b){
            echo "<p>O número $a é maior do que o número $b.</p>";
        }
        elseif($b > $a){
            echo "<p>O número $b é maior do que o número $a.</p>";
        }
        else{
            echo "<p>Os números são iguais!</p>";
        }
        echo "<hr>";

        echo "<h3>Estrutura de Seleção SWITCH/CASE</h3>";
        $opcao = 2;

        switch($opcao){

            case 1: echo "<p>Você optou por Consultar Saldo!</p>";
            break;

            case 2: echo "<p>Você optou por Efetuar Recarga!</p>";
            break;

            case 3: echo "<p>Você optou por Falar com um de nossos Atendentes!</p>";
            break;

            default: echo "<p>Opção Inválida!</p>";

        }

        echo "<hr>";

        echo "<h3>Estrutura de Repetição Pré-Teste (WHILE)</h3>";
        $i = 1;
        while ($i <= 5){
            echo "<p>O índice vale $i</p>";
            $i++;
        }

        echo "<hr>";
        echo "<h3>Estrutura de Repetição Pós-Teste (DO-WHILE)</h3>";
        $i = 1;
        do {
            echo "<p>O índice vale $i</p>";
            $i++;
        } while ($i <= 5);

        echo "<hr>";

        echo "<h3>Estrutura de Repetição por Variável de Controle (FOR)</h3>";
        for($i = 2; $i <= 10; $i+=2){
            echo "<p>O índice vale $i</p>";
        }

        echo "<hr>";

        echo "<h3>Exibindo uma lista de elementos com PHP</h3>";
        echo "<table border='1'><tr>";
            for($elemento = 1; $elemento <= 5; $elemento++){
                echo "<th>Elemento $elemento</th>";
            }
        echo "</tr></table>";
        echo "<hr>";

        echo "<h3>Exibindo uma matriz bidimensional com PHP</h3>";
        echo "<table border='1'>";
            for($linha = 1; $linha <= 10; $linha++){
                echo "<tr>";
                    for($coluna = 1; $coluna <= 10; $coluna++){
                        echo
                            "<th style='width:100px; height:100px;'>
                                Linha $linha | Coluna $coluna
                            </th>";
                    }
                echo "</tr>";
            }
        echo "</table>";

    ?>
</body>
</html>