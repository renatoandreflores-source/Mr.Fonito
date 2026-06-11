// VALIDACION DEL FORMULARIO

const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(e){

    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const telefono = document.getElementById("telefono").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();

    if(nombre === ""){
        alert("Ingrese su nombre");
        return;
    }

    if(correo === ""){
        alert("Ingrese su correo electrónico");
        return;
    }

    if(telefono === ""){
        alert("Ingrese su teléfono");
        return;
    }

    if(mensaje === ""){
        alert("Ingrese un mensaje");
        return;
    }

    alert("Consulta enviada correctamente");

    formulario.reset();

});


// EFECTO SUAVE EN LOS BOTONES DE GUIAS

const botones = document.querySelectorAll(".tutorial button");

botones.forEach(boton => {

    boton.addEventListener("click", () => {

        alert("Tutorial disponible próximamente");

    });

})

