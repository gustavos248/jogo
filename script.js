//enquanto (while)

let numero = 10

//enquanto condição for verdadeira
while (numero >= 6) {
    console.log('aprovado')
    numero = (prompt('Digite outro número'))
}
console.log('Reprovado')

//sorveteria gelada
let continuar = 's'
let pedido = ""

while (continuar === 's') {
    let novo = prompt('digite o sabor do sorvete')
    //acumulando
    pedido = pedido + "\n" + novo
    continuar = prompt('continuar? (s/n)')
}
console.log('seu pedido: ' + pedido)