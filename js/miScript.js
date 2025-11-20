class Alcancia{
    constructor(){
        this.movimientos = JSON.parse(localStorage.getItem("movimientos")) || [];
    }

    guardar(cantidad){
        const mov = { tipo: "Ahorro", cantidad: cantidad };
        this.movimientos.push(mov);
        this.guardarLS();
    }

    retirar(cantidad){
        const total = this.getSaldo();
        if (cantidad > total) {
            alert("No hay suficiente saldo para retirar.");
            return false;
        }
        const mov = { tipo: "Retiro", cantidad: cantidad };
        this.movimientos.push(mov);
        this.guardarLS();
        return true;
    }

    guardarLS(){
        localStorage.setItem("movimientos", JSON.stringify(this.movimientos));
    }

    getSaldo(){
        let total = 0;
        this.movimientos.forEach(m => {
            if (m.tipo === "Ahorro") total += m.cantidad;
            else total -= m.cantidad;
        });
        return total;
    }
}

const alcancia = new Alcancia();

document.getElementById("btnGuardar").addEventListener("click", () => {
    const cantidad = parseInt(document.getElementById("cantidadGuardar").value);
    alcancia.guardar(cantidad);
    mostrar();
});

document.getElementById("btnRetirar").addEventListener("click", () => {
    const cantidad = parseInt(document.getElementById("cantidadRetirar").value);
    if (isNaN(cantidad) || cantidad <= 0) {
        alert("Ingresa una cantidad válida");
        return;
    }
    if (alcancia.retirar(cantidad)) {
        mostrar();
    }
});

function mostrar(){
    document.getElementById("saldoTotal").innerText = "$" + alcancia.getSaldo();
    const lista = alcancia.movimientos;
    let tabla = `<table>
    <tr>
        <th>Tipo</th>
        <th>Cantidad</th>
    </tr>`;

    lista.forEach(m => {
        tabla += `<tr>
        <td>${m.tipo}</td>
        <td>$${m.cantidad}</td>
        </tr>`;
    });

    tabla += `</table>`;
    document.getElementById("tablaMovimientos").innerHTML = tabla;
}

document.addEventListener("DOMContentLoaded", mostrar);