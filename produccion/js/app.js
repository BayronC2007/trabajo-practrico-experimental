const SelectDias = document.getElementById('id-select-dias')
const btnCargarProduccion = document.getElementById('id-btn-cargar-produccion')
const btnPresentarProduccion = document.getElementById('id-btn-presentar-produccion')
const txtPresentarProduccion = document.getElementById('id-txt-presentar-produccion')
const btnProduccionTotal = document.getElementById('id-btn-produccion-total')
const txtProduccionTotal = document.getElementById('id-txt-produccion-total')
const btnMayorProduccion = document.getElementById('id-btn-mayor-produccion')
const txtMayorProduccion = document.getElementById('id-txt-mayor-produccion')
const btnMenorProduccion = document.getElementById('id-btn-menor-produccion')
const txtMenorProduccion = document.getElementById('id-txt-menor-produccion')
const btnPromedioSemanal = document.getElementById('id-btn-promedio-semanal')
const txtPromedioSemanal = document.getElementById('id-txt-promedio-semanal')
const btnSuperior = document.getElementById('id-btn-superior')
const txtSuperior = document.getElementById('id-txt-supeior')
const btnCritica = document.getElementById('id-btn-critica')
const txtCritica = document.getElementById('id-txt-critica')
const btnRepetida = document.getElementById('id-btn-repetida')
const txtRepetida = document.getElementById('id-txt-repetida')


let vectorProduccion = []
const DiasSemana = ['Lunes','Martes','Miercoles','Jueves','Viernes','Sabado','Domingo']

btnCargarProduccion.addEventListener('click',function(e){
const dimension = SelectDias.value
CargarProduccion(dimension)
console.log(vectorProduccion)
})

btnPresentarProduccion.addEventListener('click',function(e){
    txtPresentarProduccion.value = vectorProduccion.join('-')
})

btnProduccionTotal.addEventListener('click',function(e){
    const total = ProduccionTotal()
    txtProduccionTotal.value = total
    console.log(total)
})

btnMayorProduccion.addEventListener('click',function(e){
    const indice = mayorProduccion()
    const mayor = vectorProduccion[indice]
    const dia = DiasSemana[indice]

    txtMayorProduccion.value = 'Dia ='+ dia + ' Valor =' + mayor
})

btnMenorProduccion.addEventListener('click',function(e){
    const infer = menorProduccion()
    const menor = vectorProduccion[infer]
    const dia = DiasSemana[infer]

    txtMenorProduccion.value = 'Dia ='+ dia + ' Valor =' + menor
})

btnPromedioSemanal.addEventListener('click',function(e){
    const promedio = promedioSemanal()
    txtPromedioSemanal.value = promedio

})

btnSuperior.addEventListener('click',function(e){
    const superior = diaSuperior()
    txtSuperior.value = superior
})

btnCritica.addEventListener('click',function(e){
    const critica = diaCritico()
    txtCritica.value = critica
})

btnRepetida.addEventListener('click',function(e){
    const repetida = diasconproduccionRepetidos()
    txtRepetida.value = repetida
})



function CargarProduccion(dimension){
    vectorProduccion = []
    for(let i=0 ; i<dimension ; i++) {
        const numAleatorio = Math.ceil(Math.random() * 500)
    vectorProduccion[i] = numAleatorio
    }
}

function ProduccionTotal() {
    let total = 0
    for(let i=0 ; i < vectorProduccion.length ; i++) {
        total = total + vectorProduccion[i]
    }
    return total
}

function mayorProduccion(){
    let mayor = 0
    let index = 0
    for(let i = 0 ; i < vectorProduccion.length ; i++){
         const produccion = vectorProduccion[i]
         if(produccion > mayor){
            mayor = produccion
            index = i
        }
    }
    return index
}

function menorProduccion(){
    let menor = 0
    let index = 0
    for(let i=0 ; i < vectorProduccion.length ; i++){
        const produccionmenor = vectorProduccion[i]
        if(produccionmenor < menor){
            menor = produccionmenor
            index = i 
        }
    }
    return index
}

function promedioSemanal(){
    let suma = 0
    for(let i=0 ; i < vectorProduccion.length ; i++) {
        suma = suma + vectorProduccion[i]
    }
    let promedio = suma / vectorProduccion.length
    return Math.round(promedio)
}

function diaSuperior(){
    let suma=0
    for(let i=0 ; i<vectorProduccion.length;i++){
        suma = suma + vectorProduccion[i]
    }
    let promedio = suma / vectorProduccion.length
    let contador = 0
    for(let i=0; i<vectorProduccion.length;i++){
        if(vectorProduccion[i] > promedio){
        contador++
        }
    }
    return contador
}

function diaCritico(){
    let contador = 0
    for(let i=0 ; i<vectorProduccion.length;i++){
        if(vectorProduccion[i]< 100){
            contador++
        }
    }
    return contador
}

function diasconproduccionRepetidos(){
    
    let mensaje = ''
    let repetido = false

    for(let i = 0; i < vectorProduccion.length; i++){

        for(let j = i + 1; j < vectorProduccion.length; j++){

            if(vectorProduccion[i] == vectorProduccion[j]){

                mensaje +=
                'Dias: ' + diasSemana[i] +
                ' y ' + diasSemana[j] +
                ' Produccion: ' +
                vectorProduccion[i] + '\n'

                repetido = true
            }
        }
    }

    if(repetido == false){
        mensaje = 'No hay produccion repetida'
    }

    return mensaje
}