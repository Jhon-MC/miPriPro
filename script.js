const inputPresupuesto = document.getElementById("presupuesto");
const inputProducto = document.getElementById("producto");
const inputPrecio = document.getElementById("valor");
const buttonAgregar= document.getElementById("btn-agregar");
const ulListaProductos= document.getElementById("lista-productos");
const pTotal = document.getElementById("total");

let total = 0;

buttonAgregar.addEventListener("click", function() {
    const producto = inputProducto.value;
    const precio = parseFloat(inputPrecio.value);

    if (producto !== "" && !isNaN(precio)) {
        const li = document.createElement("li");
        li.textContent = producto + "- $" + precio;
        const buttonEliminar = document.createElement("button");
        buttonEliminar.textContent = "X";
        buttonEliminar.addEventListener("click", function() {
            total -= precio;
            pTotal.textContent = "Total: $" + total;
            li.remove();

            actualizarColor();            
        });
        li.appendChild(buttonEliminar);
        ulListaProductos.appendChild(li);
        inputProducto.value = "";
        inputPrecio.value = "";
        total += precio;
        pTotal.textContent = "Total: $" + total;

        actualizarColor();
    }
});

function actualizarColor () {
    if (total <= parseFloat(inputPresupuesto.value)) {
            pTotal.classList.remove("dentro-presupuesto", "fuera-presupuesto");
            pTotal.classList.add("dentro-presupuesto");
    } else 
        {
            pTotal.classList.remove("dentro-presupuesto", "fuera-presupuesto");
            pTotal.classList.add("fuera-presupuesto");
        }
}