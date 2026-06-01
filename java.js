'use strict'
document.getElementById("botaoOcultar").addEventListener("click", function() {
  document.getElementById("ocultar").style.display = "none";
});

document.getElementById("botaoMostrar").addEventListener("click", function() {
  document.getElementById("ocultar").style.display = "block";
});


document.getElementById("botaoTrocar").addEventListener("click", function() {

  let novoTexto = document.getElementById("campoTexto");

  
  document.getElementById("conteudo").innerHTML = novoTexto.value;
});

document.getElementById("botaoLimpar").addEventListener("click",function(){

  document.getElementById("campoTexto").value = "";
  document.getElementById("conteudo").innerHTML = "";
});


document.getElementById("botaoVerificar").addEventListener("click", function() {

  if(document.getElementById("opcao4").checked &&
    document.getElementById("opcao2").checked){
    alert("Você errou.");
  }else if(document.getElementById("opcao1").checked &&  
           document.getElementById("opcao3").checked){
    alert("Você acertou!!!");
  }else{
    alert("Você errou.");
  }
});


document.getElementById("botaoAdicionar").addEventListener("click", function() {

  
  const textoDigitado = document.getElementById("novaTarefa").value; 


  const novoItem = document.createElement("li");

 
  novoItem.textContent = textoDigitado;


  document.getElementById("listaTarefas").appendChild(novoItem);
});


document.getElementById("botaoConverter").addEventListener("click",function(){


  let numero = Number(document.getElementById("numeroCelsius").value)


  const F = Number(1.8 * numero + 32);
  

  console.log(F);

  document.getElementById("resultadoTemp").textContent = `${numero}°C = ${F}°F`;
});

function apagarFarois() {
    document.getElementById("circuloVermelho").style.backgroundColor = "gray";
    document.getElementById("circuloAmarelo").style.backgroundColor = "gray";
    document.getElementById("circuloVerde").style.backgroundColor = "gray";
}


document.getElementById("botaoVermelho").addEventListener("click", function(){

    apagarFarois();

    document.getElementById("circuloVermelho").style.backgroundColor = "red";

});

document.getElementById("botaoAmarelo").addEventListener("click", function(){

    apagarFarois();

    document.getElementById("circuloAmarelo").style.backgroundColor = "yellow";

});

document.getElementById("botaoVerde").addEventListener("click", function(){

    apagarFarois();

    document.getElementById("circuloVerde").style.backgroundColor = "green";

});



document.getElementById("botaoTabuada").addEventListener("click",function(){

  let x = parseInt(document.getElementById("numeroTabuada").value)

  for(let i = 1; i <= 10; i++){
    let resTabuada = x * i; 
    console.log(resTabuada); 
    const outroNumero = document.createElement("li");
    outroNumero.textContent = resTabuada
    document.getElementById("tabuada").appendChild(outroNumero);
  }
});

