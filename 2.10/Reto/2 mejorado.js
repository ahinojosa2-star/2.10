let usuariosGlobal = [];

// Obtener datos de la API
fetch('https://jsonplaceholder.typicode.com/users')
.then(response => response.json())
.then(data => {
    usuariosGlobal = data;
    mostrarUsuarios(data);
})
.catch(error => console.error("Error:", error));

// Función para mostrar usuarios
function mostrarUsuarios(usuarios, textoBusqueda = "") {
    const contenedor = document.getElementById("listaUsuarios");
    contenedor.innerHTML = "";

    usuarios.forEach(usuario => {
        const div = document.createElement("div");
        div.classList.add("usuario");

        // Resaltar coincidencias
        if (usuario.name.toLowerCase().includes(textoBusqueda.toLowerCase()) && textoBusqueda !== "") {
            div.classList.add("encontrado");
        }

        div.innerHTML = `
            <div><strong>Nombre:</strong> ${usuario.name}</div>
            <div><strong>Usuario:</strong> ${usuario.username}</div>
            <div><strong>Email:</strong> ${usuario.email}</div>
            <div><strong>Teléfono:</strong> ${usuario.phone}</div>
            <div><strong>Web:</strong> ${usuario.website}</div>
            <div><strong>Ciudad:</strong> ${usuario.address.city}</div>
            <div><strong>Empresa:</strong> ${usuario.company.name}</div>
        `;

        contenedor.appendChild(div);
    });
}

// Buscador en tiempo real
document.getElementById("buscador").addEventListener("input", function() {
    const texto = this.value;

    const filtrados = usuariosGlobal.filter(usuario =>
        usuario.name.toLowerCase().includes(texto.toLowerCase())
    );

    mostrarUsuarios(filtrados, texto);
});