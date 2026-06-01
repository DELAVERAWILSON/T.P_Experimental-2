const selectVentas = document.getElementById("id-select-ventas")
const btnCargarVentas = document.getElementById("id-btn-cargar-ventas")
const btnPresentarVentas = document.getElementById("id-btn-presentar-ventas")
const txtListadoVentas = document.getElementById("id-listado-ventas")
const btnSuperiores = document.getElementById("id-btn-superiores")
const txtSuperiores = document.getElementById("id-txt-superiores")
const btnCriticas = document.getElementById("id-btn-criticas")
const txtCriticas = document.getElementById("id-txt-criticas")
const btnPorcentajes = document.getElementById("id-btn-porcentajes")
const txtPorcentajes = document.getElementById("id-listado-porcentajes")
  
let vectorVentas = []
let vectorCategorias = []

btnCargarVentas.addEventListener("click", function(e){
    const dimension = parseInt(selectVentas.value)
    CargarDatos(dimension)
})

btnPresentarVentas.addEventListener("click", function(e){
    let listado = ""
    for(let i = 0; i < vectorVentas.length; i++){
        listado += vectorCategorias[i] + " : " + vectorVentas[i] + "\n"
    }
    txtListadoVentas.value = listado
})

btnSuperiores.addEventListener("click", function(e){
    txtSuperiores.value = CategoriasSuperiores()
})

btnCriticas.addEventListener("click", function(e){
    txtCriticas.value = VentasCriticas()
})

btnPorcentajes.addEventListener("click", function(e){
    txtPorcentajes.value = CalcularPorcentajes()
})

function CargarDatos(dimension){
    vectorVentas = []
    vectorCategorias = []
    const categorias = ["Arroz", "Azucar", "Leche", "Aceite", "Pan", "Bebidas", "Galletas", "Fideos", "Atun", "Harina"]
    for(let i = 0; i < dimension; i++){
        vectorVentas[i] = parseInt(Math.random() * 200) + 50
        vectorCategorias[i] = categorias[i]
    }
}

function CalcularTotal(){
    let total = 0
    for(let i = 0; i < vectorVentas.length; i++){
        total = total + vectorVentas[i]
    }
    return total
}

function CalcularPromedio(){
    let promedio = CalcularTotal() / vectorVentas.length
    return promedio
}

function CategoriasSuperiores(){
    let promedio = CalcularPromedio()
    let contador = 0
    for(let i = 0; i < vectorVentas.length; i++){
        if(vectorVentas[i] > promedio){
            contador++
        }
    }
    return contador
}

function VentasCriticas(){
    let contador = 0
    for(let i = 0; i < vectorVentas.length; i++){
        if(vectorVentas[i] < 100){
            contador++
        }
    }
    return contador
}

function CalcularPorcentajes(){
    let total = CalcularTotal()
    let texto = ""
    for(let i = 0; i < vectorVentas.length; i++){
        let porcentaje = (vectorVentas[i] * 100) / total
        texto += vectorCategorias[i] + " : " + porcentaje.toFixed(2) + "%\n"
    }
    return texto
}