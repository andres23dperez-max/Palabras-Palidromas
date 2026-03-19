function verificar() {
    let input = document.getElementById("texto");
    let texto = input.value;

    let limpio = texto.toLowerCase().replace(/\s/g, "");
    let invertido = limpio.split("").reverse().join("");

    let resultado = document.getElementById("resultado");

    if (limpio === invertido && texto !== "") {
        resultado.textContent = "✅ Es palíndromo";
        resultado.style.color = "lime";

        agregarATabla(texto, invertido);

    } else {
        resultado.textContent = "❌ No es palíndromo";
        resultado.style.color = "red";
    }

    input.value = "";
}

function agregarATabla(original, invertido) {
    let tabla = document.getElementById("tablaBody");

    let fila = document.createElement("tr");

    let celda1 = document.createElement("td");
    let celda2 = document.createElement("td");

    celda1.textContent = original;
    celda2.textContent = invertido;

    fila.appendChild(celda1);
    fila.appendChild(celda2);

    tabla.appendChild(fila);
}

let input = document.getElementById("texto");

input.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        verificar();
    }
});