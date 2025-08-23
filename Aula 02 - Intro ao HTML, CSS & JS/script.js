// 1
function exec1(){
    let nome = "João";
    let idade = 25;
    document.getElementById("resultado1").innerHTML = `Nome: ${nome}, Idade: ${idade}`;
}
// 2
function exec2(){
    // Este é um comentário
    document.getElementById("resultado2").innerHTML = "Comentários ajudam a entender o código!";
}
// 3
function exec3(){
    let a = "Texto";
    let b = 123;
    document.getElementById("resultado3").innerHTML = `a = ${a}, b = ${b}`;
}
// 4
function exec4(){
    let texto = "Olá";
    let numero = 42;
    let logico = true;
    let lista = [1,2,3];
    let objeto = {nome:"Ana", idade:30};
    document.getElementById("resultado4").innerHTML = 
        `${texto} | ${numero} | ${logico} | ${lista} | ${objeto.nome} - ${objeto.idade}`;
}
// 5
function exec5(){
    let idade = prompt("Digite sua idade:");
    let msg = idade >= 18 ? "Maior de idade" : "Menor de idade";
    document.getElementById("resultado5").innerHTML = msg;
}
// 6
function exec6(){
    let out = "";
    for(let i=1;i<=5;i++){ out += i + " "; }
    document.getElementById("resultado6").innerHTML = out;
}
// 7
function exec7(){
    let i=1, out="";
    while(i<=5){ out += i + " "; i++; }
    document.getElementById("resultado7").innerHTML = out;
}
// 8
function exec8(){
    let a = Number(prompt("Digite o primeiro número:"));
    let b = Number(prompt("Digite o segundo número:"));
    let res = `Soma: ${a+b} <br> Subtração: ${a-b} <br> Multiplicação: ${a*b} <br> Divisão: ${(a/b).toFixed(2)}`;
    document.getElementById("resultado8").innerHTML = res;
}
// 9
function exec9(){
    let x = 10;
    let out = `Inicial: ${x}<br>`;
    x++;
    out += `Incremento: ${x}<br>`;
    x--;
    out += `Decremento: ${x}<br>`;
    x += 5;
    out += `Mais 5: ${x}`;
    document.getElementById("resultado9").innerHTML = out;
}
// 10
function exec10(){
    let a = 5, b = "5";
    let res = `a == b: ${a == b} <br> a === b: ${a === b} <br> a != b: ${a != b} <br> a !== b: ${a !== b}`;
    document.getElementById("resultado10").innerHTML = res;
}
// 11
function exec11(){
    function saudacao(nome){ return "Olá " + nome; }
    let nome = prompt("Digite seu nome:");
    document.getElementById("resultado11").innerHTML = saudacao(nome);
}
// 12
function exec12(){
    let carro = {marca:"Toyota", modelo:"Corolla", ano:2022};
    document.getElementById("resultado12").innerHTML = 
        `${carro.marca} ${carro.modelo} - ${carro.ano}`;
}
// 13
document.getElementById("eventoBtn").addEventListener("click", function(){
    document.getElementById("resultado13").innerHTML = "Botão clicado!";
});