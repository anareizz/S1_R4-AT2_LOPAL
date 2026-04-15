let altura
altura = Number(prompt("Poderia informar sua altura?"));
if(isNaN(altura)){alert("voce nao digitou um numero");}
else if(altura >= 1.40 ){alert("Entrada permitida")}
else{alert("Entrada proibida")}