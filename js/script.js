var botonesAgregar = document.querySelectorAll(".btn-agregar");
var botonesInscripcion = document.querySelectorAll(".btn-inscripcion");
var formulario = document.getElementById("formulario-contacto");
var fotosGaleria = document.querySelectorAll(".foto");
var contadorCarrito = document.getElementById("contador-carrito");
var botonSubir = document.getElementById("btn-subir");
var cantidadProductos = 0;

function mostrarMensaje(texto) {
    var mensaje = document.getElementById("mensaje-flotante");

    if (mensaje == null) {
        mensaje = document.createElement("div");
        mensaje.id = "mensaje-flotante";
        mensaje.className = "mensaje-flotante";
        document.body.appendChild(mensaje);
    }

    mensaje.textContent = texto;
    mensaje.classList.add("mostrar");

    setTimeout(function () {
        mensaje.classList.remove("mostrar");
    }, 2200);
}

for (var i = 0; i < botonesAgregar.length; i++) {
    botonesAgregar[i].addEventListener("click", function () {
        cantidadProductos++;

        if (contadorCarrito != null) {
            contadorCarrito.textContent = cantidadProductos;
        }

        this.textContent = "Agregado";
        this.classList.add("boton-ok");
        mostrarMensaje("Producto agregado al carrito.");

        var boton = this;
        setTimeout(function () {
            boton.textContent = "Agregar";
            boton.classList.remove("boton-ok");
        }, 2000);
    });
}

for (var j = 0; j < botonesInscripcion.length; j++) {
    botonesInscripcion[j].addEventListener("click", function () {
        this.textContent = "Inscrito";
        this.classList.add("boton-ok");
        mostrarMensaje("Inscripción registrada correctamente.");

        var boton = this;
        setTimeout(function () {
            boton.textContent = "Inscribirse";
            boton.classList.remove("boton-ok");
        }, 2000);
    });
}

for (var k = 0; k < fotosGaleria.length; k++) {
    fotosGaleria[k].addEventListener("click", function () {
        this.classList.toggle("seleccionada");
        mostrarMensaje("Imagen seleccionada en la galería.");
    });
}

if (formulario != null) {
    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();
        mostrarMensaje("Mensaje enviado correctamente.");
        formulario.reset();
    });
}

if (botonSubir != null) {
    window.addEventListener("scroll", function () {
        if (window.scrollY > 300) {
            botonSubir.style.display = "block";
        } else {
            botonSubir.style.display = "none";
        }
    });

    botonSubir.addEventListener("click", function () {
        window.scrollTo(0, 0);
    });
}
