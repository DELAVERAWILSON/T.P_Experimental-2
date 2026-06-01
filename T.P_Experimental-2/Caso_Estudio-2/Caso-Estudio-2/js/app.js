const selectCitas = document.getElementById("id-select-citas")
const btnCargarCitas = document.getElementById("id-btn-cargar-citas")
const btnPresentarCitas = document.getElementById("id-btn-presentar-citas")
const txtListadoCitas = document.getElementById("id-listado-citas")
const btnSuperiores = document.getElementById("id-btn-superiores")
const txtSuperiores = document.getElementById("id-txt-superiores")
const btnCriticas = document.getElementById("id-btn-criticas")
const txtCriticas = document.getElementById("id-txt-criticas")
const btnPorcentajes = document.getElementById("id-btn-porcentajes")
const txtPorcentajes = document.getElementById("id-listado-porcentajes")

let vectorCitas = []
let vectorEspecialidades = []

btnCargarCitas.addEventListener("click", function(e){
    const dimension = parseInt(selectCitas.value)
    CargarDatos(dimension)
})

btnPresentarCitas.addEventListener("click", function(e){
    let listado = ""
    for(let i = 0; i < vectorCitas.length; i++){
        listado += vectorEspecialidades[i] + " : " + vectorCitas[i] + "\n"
    }
    txtListadoCitas.value = listado
})

btnSuperiores.addEventListener("click", function(e){
    txtSuperiores.value = EspecialidadesSuperiores()
})

btnCriticas.addEventListener("click", function(e){
    txtCriticas.value = DemandasCriticas()
})

btnPorcentajes.addEventListener("click", function(e){
    txtPorcentajes.value = CalcularPorcentajes()
})

function CargarDatos(dimension){
    vectorCitas = []
    vectorEspecialidades = []
    const especialidades = ["Ortodoncia", "Periodoncia", "Endodoncia", "Estetica", "Implantes", "Urgencias", "Limpieza", "Cirugia", "Radiologia", "Pediatria"]
    const citasBase = [85, 102, 98, 180, 98, 175, 150, 120, 140, 90]

    for(let i = 0; i < dimension; i++){
        vectorCitas[i] = citasBase[i]
        vectorEspecialidades[i] = especialidades[i]
    }
}

function CalcularTotal(){
    let total = 0
    for(let i = 0; i < vectorCitas.length; i++){
        total = total + vectorCitas[i]
    }
    return total
}

function CalcularPromedio(){
    let promedio = CalcularTotal() / vectorCitas.length
    return promedio
}

function EspecialidadesSuperiores(){
    let promedio = CalcularPromedio()
    let contador = 0
    for(let i = 0; i < vectorCitas.length; i++){
        if(vectorCitas[i] > promedio){
            contador++
        }
    }
    return contador
}

function DemandasCriticas(){
    let contador = 0
    for(let i = 0; i < vectorCitas.length; i++){
        if(vectorCitas[i] < 100){
            contador++

        }
    }
    return contador
}

function CalcularPorcentajes(){
    let total = CalcularTotal()
    let texto = ""
    for(let i = 0; i < vectorCitas.length; i++){
        let porcentaje = (vectorCitas[i] * 100) / total
        texto += vectorEspecialidades[i] + " : " + porcentaje.toFixed(2) + "%\n"
    }
    return texto
}