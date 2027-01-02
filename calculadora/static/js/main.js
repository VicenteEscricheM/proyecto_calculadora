const contenedorPrincipal = document.querySelector(".cuerpo_calculadora");
const output = document.querySelector(".output");

//Prueba 1
/*
contenedorPrincipal.addEventListener("click", (e) =>{
    //Se guarda en la variable botón la etiqueta 'a' registrada
    const boton = e.target.closest("a");
    console.log(boton.textContent);

    const botonCadena = JSON.stringify(boton.textContent);

    localStorage.setItem('numero1', botonCadena);



    //Prueba para mostrar el número en la pestaña de output
    const numeroRecuperado = localStorage.getItem('numero1');
    
    const output = document.querySelector(".output");
    output.textContent = JSON.parse(numeroRecuperado);
})*/

//Función para limpiar el output al hacer click en el botón 'C'
const limpiarOutput = () => {
    output.textContent = "";

}

//Función para eliminar los registros guardados en sessionStorage
const limpiarSessionStorage = () => {
    sessionStorage.removeItem('num_guardado');
    sessionStorage.removeItem('resultado')
}


/*
Funciones para las operaciones matemáticas
A cada función se le pasa como parámetro el numRecuperado de sessionStorage al ser llamada tras clickar en '='
*/

const sumar = (numRecuperado) => {

    //Transformación de las cadenas a números
    const numConvertido = Number.parseInt(numRecuperado);
    const outputConvertido = Number.parseInt(output.textContent);

    const resultado = numConvertido + outputConvertido;

    //El resultado se convierta en cadena para poder guardarlo en sessionStorage
    //Es necesario guardarlo en sessionStorage para poder recuperar en futuras operaciones
    sessionStorage.setItem('resultado', JSON.stringify(resultado))

    //Se recupera de sessionStorage para mostrarlo en el output
    let resultadoRecuperado = JSON.parse(sessionStorage.getItem('resultado'))
    //Se muestra el resultado por pantalla
    output.textContent = resultadoRecuperado;
}

const restar = (numRecuperado) => {
    //Transformación de las cadenas a números
    const numConvertido = Number.parseInt(numRecuperado);
    const outputConvertido = Number.parseInt(output.textContent);

    const resultado = numConvertido - outputConvertido;

    sessionStorage.setItem('resultado', JSON.stringify(resultado))

    //Se recupera de sessionStorage para mostrarlo en el output
    let resultadoRecuperado = JSON.parse(sessionStorage.getItem('resultado'))
    //Se muestra el resultado por pantalla
    output.textContent = resultadoRecuperado;
    
}

const multiplicar = (numRecuperado) =>{
    //Transformación de las cadenas a números
    const numConvertido = Number.parseInt(numRecuperado);
    const outputConvertido = Number.parseInt(output.textContent);

    const resultado = numConvertido * outputConvertido;

    sessionStorage.setItem('resultado', JSON.stringify(resultado))

    //Se recupera de sessionStorage para mostrarlo en el output
    let resultadoRecuperado = JSON.parse(sessionStorage.getItem('resultado'))
    //Se muestra el resultado por pantalla
    output.textContent = resultadoRecuperado;
        
}

//TODO: Arreglar que los números decimales se muestren bien
const dividir = (numRecuperado) => {
    //Transformación de las cadenas a números
    const numConvertido = Number.parseInt(numRecuperado);
    const outputConvertido = Number.parseInt(output.textContent);

    const resultado = numConvertido / outputConvertido;

    sessionStorage.setItem('resultado', JSON.stringify(resultado))

    //Se recupera de sessionStorage para mostrarlo en el output
    let resultadoRecuperado = JSON.parse(sessionStorage.getItem('resultado'))
    //Se muestra el resultado por pantalla
    output.textContent = resultadoRecuperado;
}


//PRUEBA 2: Modificar el textContent del output y al hacer click sobre un enlace que no sea un número, se guardará en sessionStorage
contenedorPrincipal.addEventListener("click", (e) =>{
    //Se guarda en la variable botón la etiqueta 'a' registrada
    const boton = e.target.closest("a");
    const textoBtn = boton.textContent;
    let array_operadores = ['+', '-', 'x', '%', '=']

    //Al hacer click en el botón limpiar, se limpia el output y el contenido guardado en sessionStorage
    if (textoBtn == 'C') {
        limpiarOutput();
        limpiarSessionStorage();
    }
    //Si el elemento sobre el que se ha hecho click no es un operador matemático (será un número), se mostrará en la ventana del output
    else if (!array_operadores.includes(textoBtn)){
        output.textContent += textoBtn;
        console.log("En el else if", output.textContent);
    }
    else if(textoBtn == '+'){
        //Se guarda en sessionStorage el valor de output
        sessionStorage.setItem('num_guardado', JSON.stringify(output.textContent))
        sessionStorage.setItem('operador', JSON.stringify(textoBtn))
        limpiarOutput();
    }
    else if(textoBtn == '-'){
        //Se guarda en sessionStorage el valor de output
        sessionStorage.setItem('num_guardado', JSON.stringify(output.textContent))
        sessionStorage.setItem('operador', JSON.stringify(textoBtn))
        limpiarOutput();
    }
    else if(textoBtn == 'x'){
        //Se guarda en sessionStorage el valor de output
        sessionStorage.setItem('num_guardado', JSON.stringify(output.textContent))
        sessionStorage.setItem('operador', JSON.stringify(textoBtn))
        limpiarOutput();
    }
    else if(textoBtn == '%'){
        //Se guarda en sessionStorage el valor de output
        sessionStorage.setItem('num_guardado', JSON.stringify(output.textContent))
        sessionStorage.setItem('operador', JSON.stringify(textoBtn))
        limpiarOutput();
    }
    else if(textoBtn == '='){
        //TODO: El resultado habría que reconvertirlo en número
        const numRecuperado = JSON.parse(sessionStorage.getItem('num_guardado'))
        const operadorRecuperado = JSON.parse(sessionStorage.getItem('operador'))
        //Se realiza la operación pertinente en base al operador recuperado de sessionStorage

        if(operadorRecuperado == '+'){
            sumar(numRecuperado);
        }
        else if (operadorRecuperado == '-'){
            restar(numRecuperado);
        }
        else if (operadorRecuperado == 'x'){
            multiplicar(numRecuperado);
        }
        else if(operadorRecuperado == '%'){
            dividir(numRecuperado);
        }
    }
    
})



/*PRUEBA: Se va a crear otro addeventlistener únicamente para el botón igual */
/*const igual = document.querySelector(".igual");
igual.addEventListener('click', (e) => {
    const boton = e.target.closest("a");
    const textoBtn = boton.textContent;


    
})*/



/*
Los siguientes dos eventos recogen el momento en el que un botón está siendo pulsado
Al pulsarlo, se le añade la clase CSS 'active'; al levantar la pulsación, se le quita
*/
contenedorPrincipal.addEventListener("mousedown", (e) =>{
    //Se guarda en la variable 'botón' la etiqueta 'a' registrada
    const boton = e.target.closest("a");
    boton.classList.add("active");
})

contenedorPrincipal.addEventListener("mouseup", (e) =>{
    //Se guarda en la variable 'botón' la etiqueta 'a' registrada
    const boton = e.target.closest("a");
    boton.classList.remove("active");
})

