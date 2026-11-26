const formatoMoneda = new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR'
});
let siguienteIdFila = 1;
let validacionFacturaIntentada = false;

function redondearImporte(valor) {
    return Math.round((valor + Number.EPSILON) * 100) / 100;
}

function actualizarTotalFactura() {
    const total = [...document.querySelectorAll('#tablaCuerpo .total-cell')]
        .reduce((suma, celda) => suma + Number(celda.dataset.amount || 0), 0);
    document.getElementById('totalFactura').textContent = formatoMoneda.format(redondearImporte(total));
}

function actualizarFila(fila) {
    const cantidad = Number(fila.querySelector('.quantity-input').value);
    const precio = Number(fila.querySelector('.price-input').value);
    const iva = Number(fila.querySelector('.iva-select').value);
    const importe = redondearImporte(cantidad * precio);
    const total = redondearImporte(importe * (1 + iva / 100));
    const importeCelda = fila.querySelector('.amount-cell');
    const totalCelda = fila.querySelector('.total-cell');

    importeCelda.dataset.amount = Number.isFinite(importe) ? String(importe) : '0';
    totalCelda.dataset.amount = Number.isFinite(total) ? String(total) : '0';
    importeCelda.textContent = formatoMoneda.format(Number.isFinite(importe) ? importe : 0);
    totalCelda.textContent = formatoMoneda.format(Number.isFinite(total) ? total : 0);
    actualizarTotalFactura();
}

function calcularImporte(control) {
    const fila = control.closest('tr');
    actualizarFila(fila);
    return fila.querySelector('.amount-cell').textContent;
}

function calcularTotal(control) {
    const fila = control.closest('tr');
    actualizarFila(fila);
    return Number(fila.querySelector('.total-cell').dataset.amount);
}

function crearCeldaConControl(control, ayuda) {
    const celda = document.createElement('td');
    celda.append(control);
    if (ayuda) {
        const feedback = document.createElement('div');
        feedback.className = 'invalid-feedback';
        feedback.textContent = ayuda;
        celda.append(feedback);
    }
    return celda;
}

function agregarFila() {
    const tablaCuerpo = document.getElementById('tablaCuerpo');
    const id = siguienteIdFila++;
    const fila = document.createElement('tr');

    const descripcion = document.createElement('input');
    descripcion.type = 'text';
    descripcion.className = 'form-control description-input';
    descripcion.value = 'Rueda';
    descripcion.maxLength = 100;
    descripcion.setAttribute('aria-label', `Descripción del concepto ${id}`);

    const cantidad = document.createElement('input');
    cantidad.type = 'number';
    cantidad.className = 'form-control quantity-input';
    cantidad.value = '2';
    cantidad.min = '1';
    cantidad.step = '1';
    cantidad.setAttribute('aria-label', `Cantidad del concepto ${id}`);

    const precio = document.createElement('input');
    precio.type = 'number';
    precio.className = 'form-control price-input';
    precio.value = '20.00';
    precio.min = '0';
    precio.step = '0.01';
    precio.setAttribute('aria-label', `Precio del concepto ${id}`);

    const iva = document.createElement('select');
    iva.className = 'form-select iva-select';
    iva.setAttribute('aria-label', `IVA del concepto ${id}`);
    [
        ['0', '0%'],
        ['4', '4%'],
        ['10', '10%'],
        ['21', '21%']
    ].forEach(([valor, texto]) => {
        const opcion = document.createElement('option');
        opcion.value = valor;
        opcion.textContent = texto;
        opcion.selected = valor === '21';
        iva.append(opcion);
    });

    const importe = document.createElement('td');
    importe.className = 'amount-cell';
    const total = document.createElement('td');
    total.className = 'total-cell';
    const acciones = document.createElement('td');
    const borrar = document.createElement('button');
    borrar.type = 'button';
    borrar.className = 'btn btn-sm btn-outline-danger delete-row';
    borrar.setAttribute('aria-label', `Borrar concepto ${id}`);
    borrar.innerHTML = '<i class="bi bi-trash" aria-hidden="true"></i>';
    acciones.append(borrar);

    fila.append(
        crearCeldaConControl(descripcion, 'Introduce una descripción.'),
        crearCeldaConControl(cantidad, 'La cantidad debe ser un entero mayor que cero.'),
        crearCeldaConControl(precio, 'El precio debe ser un número no negativo con hasta 2 decimales.'),
        crearCeldaConControl(iva, 'Selecciona un tipo de IVA válido.'),
        importe,
        total,
        acciones
    );
    tablaCuerpo.append(fila);
    actualizarFila(fila);
    if (validacionFacturaIntentada) validarFilasFactura();
}

function validarFilasFactura() {
    validacionFacturaIntentada = true;
    const filas = [...document.querySelectorAll('#tablaCuerpo tr')];
    const errorFactura = document.getElementById('errorFactura');
    let valido = filas.length > 0;
    const ivasPermitidos = new Set(['0', '4', '10', '21']);

    filas.forEach(fila => {
        const descripcion = fila.querySelector('.description-input');
        const cantidad = fila.querySelector('.quantity-input');
        const precio = fila.querySelector('.price-input');
        const iva = fila.querySelector('.iva-select');
        const cantidadValida = /^\d+$/.test(cantidad.value) && Number(cantidad.value) >= 1;
        const precioValido = /^\d+(?:\.\d{1,2})?$/.test(precio.value) && Number.isFinite(Number(precio.value)) && Number(precio.value) >= 0;
        const filaValida = [
            [descripcion, descripcion.value.trim().length > 0],
            [cantidad, cantidadValida],
            [precio, precioValido],
            [iva, ivasPermitidos.has(iva.value)]
        ];

        filaValida.forEach(([control, esValido]) => {
            control.classList.toggle('is-invalid', !esValido);
            control.setAttribute('aria-invalid', String(!esValido));
        });
        valido = filaValida.every(([, esValido]) => esValido) && valido;
    });

    errorFactura.classList.toggle('d-block', !valido);
    document.getElementById('factura').classList.toggle('border-danger', !valido);
    return valido;
}

document.getElementById('botonAgregarFila').addEventListener('click', agregarFila);
document.getElementById('tablaCuerpo').addEventListener('input', event => {
    const fila = event.target.closest('tr');
    if (!fila) return;
    actualizarFila(fila);
    if (validacionFacturaIntentada) validarFilasFactura();
});
document.getElementById('tablaCuerpo').addEventListener('change', event => {
    const fila = event.target.closest('tr');
    if (!fila) return;
    actualizarFila(fila);
    if (validacionFacturaIntentada) validarFilasFactura();
});
document.getElementById('tablaCuerpo').addEventListener('click', event => {
    const boton = event.target.closest('.delete-row');
    if (!boton) return;
    boton.closest('tr').remove();
    actualizarTotalFactura();
    if (validacionFacturaIntentada) validarFilasFactura();
});

function iniciarTablaFactura() {
    agregarFila();
}

iniciarTablaFactura();
