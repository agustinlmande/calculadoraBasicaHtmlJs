console.log("script conectado exitosamente");

const txtOp1 = document.getElementById("op1");
const txtOperador = document.getElementById("operador");
const txtOp2 = document.getElementById("op2");
const btnCalcular = document.getElementById("calcular");
const pResultado = document.getElementById("resultado");

btnCalcular.addEventListener('click', calcular)

function calcular() {
    console.log("calcular funcionando");
    console.log(txtOperador.value);

    const operador = txtOperador.value;
    const op1 = parseFloat(txtOp1.value);
    const op2 = parseFloat(txtOp2.value);

    if ((operador=="+" || operador=="-" || operador=="*" || operador=="/") && isNaN(op1)==false && isNaN(op2)==false){
        console.log("calculo posible");
        pResultado.innerText = "calculo posible";
        let resultado;
        switch(operador){
            case "+":
                resultado = op1 + op2;
                break;
            case "-":
                if (op1>op2){resultado = op1 - op2;}
                else{resultado = op2 - op1;
                }
                break;
            case "*":
                resultado = op1 * op2;
                break;
            case "/":
                resultado = op1/op2;
                break;           
        }
        pResultado.style = "background-color:green";

        pResultado.innerText = "Resultado: " + resultado;
    }else{
        console.log("calculo imposible");
        pResultado.style = "background-color:red";
        pResultado.innerText = "¡CALCULO IMPOSIBLE!";
    }
}