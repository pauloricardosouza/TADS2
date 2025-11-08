<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Aprendendo PHP</title>
</head>
<body>
    <?php
        //Início do bloco de código PHP

            $anoAtual      = 2025;

            $anoNascimento = 2007;

            $altura        = 1.75;

            $nomeUsuario   = "Horácio Klabin";

            $valorProduto  = 100.00;

            $valorDesconto = 0.8;

            echo "<div style='padding:20px; background-color:lightblue;'>
                    <p style='color:red'>Compre agora e ao invés de pagar " . $valorProduto .
                        " ganhe um desconto de 20% e pague apenas R$ " .
                        $valorPagar = ($valorProduto *  $valorDesconto)  .
                    ",00.</p>
                </div>
            ";

            /*
            echo "<p style='color:green;'>" . $nomeUsuario . " nasceu no ano de " .
                 $anoNascimento . "Portanto, " . $nomeUsuario . " possui " .
                 $anoAtual - $anoNascimento . " anos de idade!</p>";
            */

            

        //Fim do bloco de código PHP
    ?>
</body>
</html>