const contenedorPrincipal = document.querySelector(".cuerpo_calculadora");
const output = document.querySelector(".output");

//TODO: Seguramente haya que enchufarle sessionStorage, y no localStorage!!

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
const limpiar = () => {
    output.textContent = "";
}

/* Funciones para las operaciones matemáticas */
const sumar = () => {
    //Sumará el número guardado en localstorage + el número del output (que será el último seleccionado por el usuario) al hacer click en '='
    const num_recuperado = JSON.parse(localStorage.getItem('num_guardado'));

    //Transformación de las cadenas a números
    const numConvertido = Number.parseInt(num_recuperado);
    const outputConvertido = Number.parseInt(output.textContent);

    const resultado = numConvertido + outputConvertido;

    //El resultado se convierta en cadena para poder guardarlo en localstorage
    localStorage.setItem('resultado', JSON.stringify(resultado))
}


//PRUEBA 2: Modificar el textContent del output y al hacer click sobre un enlace que no sea un número, se guardará en localstorage
contenedorPrincipal.addEventListener("click", (e) =>{
    //Se guarda en la variable botón la etiqueta 'a' registrada
    const boton = e.target.closest("a");
    const textoBtn = boton.textContent;
    //Al hacer click en el botón limpiar, se limpia el output
    if (textoBtn == 'C') {
        limpiar();
    }
    //Si se ha hecho click sobre un operador matemático, se guardará el contenido del output en localstorage y se accederá a la función matemática pertinente
    else if(textoBtn == '+'){
        limpiar();
        localStorage.setItem('num_guardado', output.textContent)
        sumar();
    }
    else if(textoBtn == '='){
        //TODO: El resultado habría que reconvertirlo en número
        output.textContent = localStorage.getItem('resultado');
    }
    else{
        output.textContent += textoBtn;
    }

})