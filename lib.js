function inicializar_datos() {
    atletas = [
        new Atleta("Antonio", "Sánchez", "Sub-16", 15, "100 metros", 1, 3),
        new Atleta("Pepe", "Salguero", "Sub-18", 18, "400 metros", 2, 5),
        new Atleta("Juan", "Gutierrez", "Sub-20", 20, "1500 metros", 3, 9),
        new Atleta("Manolo", "Carrion", "Senior", 23, "Maratón", 4, 30),
        new Atleta("Alberto", "Morales", "Máster", 28, "Salto de longitud", 5, 6),
        new Atleta("Alejandro", "Bonilla", "Sub-16", 16, "100 metros", 6, 4),
        new Atleta("Jose", "Delgado", "Sub-18", 17, "400 metros", 7, 6),
        new Atleta("Eduardo", "Cardoso", "Sub-20", 19, "1500 metros", 8, 10),
        new Atleta("Álvaro", "Fernandez", "Senior", 22, "Maratón", 9, 33),
        new Atleta("Daniel", "Salvat", "Máster", 30, "Salto de longitud", 10, 5)
    ];
}

function imprimir_tabla(atletas) {
    const cuerpo_tabla = document.getElementById("cuerpo-tabla-atletas");
    vaciar_tabla();
    atletas.forEach(atleta => {
        const tr = document.createElement("tr");
        cuerpo_tabla.appendChild(tr);

        Object.values(atleta).forEach((dato) => {
            const td = document.createElement("td");
            td.textContent = dato;
            tr.appendChild(td);
        });
    });
}

function buscar_categoria(atletas) {
    const categoria = prompt("Introduce una categoria:");
    if (categoria == null) {
        return;
    }
    const filtro = atletas.filter(atleta => atleta.categoria.trim().toUpperCase() === categoria.trim().toUpperCase());
    imprimir_tabla(filtro);
    if (filtro.length == 0) {
        const cuerpo_tabla = document.getElementById("cuerpo-tabla-atletas");
        const span = document.createElement("span");
        span.classList.add("mensaje-vacio");
        span.textContent = "No hay datos";
        cuerpo_tabla.appendChild(span);
    }
}

function mostrar_atletas() {
    imprimir_tabla(atletas);
    let inputBusqueda = document.getElementById("input-busqueda");
    inputBusqueda.value = "";
}

function edad_media(atletas) {
    let totalEdad = atletas.map(atleta => atleta.edad).reduce((acum, edad) => acum + edad, 0);
    let mensaje = `La edad media de los atletas es ${totalEdad / atletas.length}`;
    let msgEdadMedia = document.getElementById("msg-estadisticas");
    msgEdadMedia.textContent = mensaje;
}

function atleta_mayor(atletas) {
    let mas_edad = [];
    mas_edad.push(atletas.slice().sort((c1, c2) => c2.edad - c1.edad)[0]);
    imprimir_tabla(mas_edad);
}

function atleta_menor(atletas) {
    let menor_edad = [];
    menor_edad.push(atletas.slice().sort((c1, c2) => c1.edad - c2.edad)[0]);
    imprimir_tabla(menor_edad);
}

function inscribir_atleta(atletas) {
    let nombre = window.prompt("Introduce el nombre: ");
    let apellidos = window.prompt("Introduce los apellidos: ");
    let categoria = window.prompt("Introduce la categoria: ");
    let edad = parseInt(window.prompt("Introduce la edad: "));
    let especialidad = window.prompt("Introduce la especialidad: ")
    let dorsal = parseInt(window.prompt("Introduce el dorsal: "));
    let mejor_marca = parseFloat(window.prompt("Introduce la mejor marca: "));

    let atletaNuevo = new Atleta(nombre, apellidos, categoria, edad, especialidad, dorsal, mejor_marca);
    atletas.push(atletaNuevo);
    imprimir_tabla(atletas);

}

function dar_de_baja(atletas) {
    let dorsal = window.prompt("Introduce el dorsal: ");
    let posEliminar = atletas.findIndex(atleta => atleta.dorsal == dorsal);
    atletas.splice(posEliminar, 1);
    imprimir_tabla(atletas);
}

function ordenar(criterio, atletas) {
    const AtletasOrdenados = [...atletas].sort((c1, c2) => c1[criterio].localeCompare(c2[criterio])); //Octavio he utilizado el ... para no modificar el array original
    imprimir_tabla(AtletasOrdenados);
}

function vaciar_tabla() {
    const cuerpo_tabla = document.getElementById("cuerpo-tabla-atletas");
    cuerpo_tabla.textContent = "";
}