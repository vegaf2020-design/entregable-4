const form = document.querySelector(".contact-form form");

form.addEventListener("submit", (Event) => {
    Event.preventDefault();

    const nombre = document.getElementById('Nombre').value;
    const descripcion = document.getElementById('descripcion').value;
    const correo = document.getElementById('email').value;

    console.log("Nombre:", nombre);
    console.log("Descripción:", descripcion);
    console.log("Correo:", correo);

    alert("Hola " + nombre + ", su correo es " + correo + " y su motivo de contacto es: \n" + descripcion);
});