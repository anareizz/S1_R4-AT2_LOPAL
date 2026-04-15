let valor = Number(prompt("insira o valor da sua compra"));
let valordescontado, cashback;
if(isNaN(valor)){
    alert("voce nao digitou um numero");
}else{
    if(valor >= 150 ){valordescontado=valor - (valor * 2/100);
        alert("Sua compra passou de 150 reais, entao ele sera descontado e tera um novo valor de:" &valordescontado)

    }else{
        cashback=valor * 2/100
        alert ("sua compra nao passou de 150 reais, entao voce vai ter um cashback de:" &toFixed (cashback, 2))
    }
}