const contenedorPrincipal = document.querySelector(".cuerpo_calculadora");

contenedorPrincipal.addEventListener("click", (e) =>{
    const boton = e.target.closest("a");
    console.log(boton.textContent);

    const botonCadena = JSON.stringify(boton.textContent);

    localStorage.setItem('numero1', botonCadena);



    /*Prueba para mostrar el número en la pestaña de output */
    const numeroRecuperado = localStorage.getItem('numero1');
    
    const output = document.querySelector(".output");
    output.textContent = JSON.parse(numeroRecuperado);
})
