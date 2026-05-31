let semana = 1
const totalSemanas = 50
let propuestaAtendidas = 0
console.log("Seguimiento comunitario semana a semana")

while (semana <= totalSemanas) {
  console.log("Semana número:", semana)
  console.log("Propuestas atendidas hasta ahora:", propuestaAtendidas)
    semana = semana + 1
    propuestaAtendidas = propuestaAtendidas + 3
}

console.log("Seguimiento comunitario finalizado. Total de propuestas atendidas:", propuestaAtendidas)