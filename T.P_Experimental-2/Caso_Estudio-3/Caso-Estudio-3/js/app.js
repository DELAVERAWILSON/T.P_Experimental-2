const selectEjemplo = document.getElementById("id-select-ejemplo")
const btnCargarEjemplo = document.getElementById("id-btn-cargar-ejemplo")
const btnPresentarEjemplo = document.getElementById("id-btn-presentar-ejemplo")
const btnPresentarZonas = document.getElementById("id-btn-presentar-zonas")
const txtZonas = document.getElementById("id-txt-zonas")
const btnTotal = document.getElementById("id-btn-total")
const btnPromedio = document.getElementById("id-btn-promedio")
const btnSuperior = document.getElementById("id-btn-superior")
const btnCritico = document.getElementById("id-btn-critico")
const btnPorcentaje = document.getElementById("id-btn-porcentaje")
const txtListadoEjemplo = document.getElementById("id-txt-listado-ejemplo")
const txtTotal = document.getElementById("id-txt-total")
const txtPromedio = document.getElementById("id-txt-promedio")
const txtSuperior = document.getElementById("id-txt-superior")
const txtCritico = document.getElementById("id-txt-critico")
const txtPorcentaje = document.getElementById("id-txt-porcentaje")

let vectorEjemplo = []
const vectorZonas = ["Norte", "Sur", "Este", "Oeste", "Centro", "Noroeste", "Sureste"]

btnCargarEjemplo.addEventListener("click", function(e){
    const dimension = Number(selectEjemplo.value)
    vectorEjemplo = []
    cargarVector(dimension)
})

btnPresentarEjemplo.addEventListener("click", function(e){
    txtListadoEjemplo.value = vectorEjemplo.join(" , ")
})

btnPresentarZonas.addEventListener("click", function(e){
    let texto = ""
    for (let i = 0; i < vectorEjemplo.length; i++){
        texto += vectorZonas[i]
        if (i < vectorEjemplo.length - 1){
            texto += ", "
        }
    }
    txtZonas.value = texto
})

btnTotal.addEventListener("click", function(e){
    txtTotal.value = total()
})

btnPromedio.addEventListener("click", function(e){
    txtPromedio.value = promedio().toFixed(2)
})

btnSuperior.addEventListener("click", function(e){
    let prom = promedio()
    let contador = 0
    for (let i = 0; i < vectorEjemplo.length; i++){
        if (vectorEjemplo[i] > prom) {
            contador++
        }
    }
    txtSuperior.value = contador
})

btnCritico.addEventListener("click", function(e){
    let contador = 0
    for (let i = 0; i < vectorEjemplo.length; i++){
        if (vectorEjemplo[i] < 100) {
            contador++
        }
    }
    txtCritico.value = contador
})

btnPorcentaje.addEventListener("click", function(e){
    let suma = total()
    let texto = ""
    for (let i = 0; i < vectorEjemplo.length; i++){
        let porcentaje = (vectorEjemplo[i] / suma) * 100
        texto += vectorZonas[i] + " : "
        texto += porcentaje.toFixed(1) + "%\n"
    }
    txtPorcentaje.value = texto
})

function cargarVector(dimension){
    for (let i = 0; i < dimension; i++){
        const numEntero = Math.floor(Math.random() * (500 - 50 + 1)) + 50
        vectorEjemplo[i] = numEntero
    }
}

function total(){
    let suma = 0
    for (let i = 0; i < vectorEjemplo.length; i++){
        suma += vectorEjemplo[i]
    }
    return suma
}

function promedio(){
    return total() / vectorEjemplo.length
}