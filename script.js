
const boton = document.getElementById("entrar");

boton.addEventListener("click", () => {
    document.getElementById("recuerdos").scrollIntoView({
        behavior: "smooth"
    });
});
