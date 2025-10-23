function limpiarDatos() {
    document.getElementById('producto').value = '';
    document.getElementById('Descripcion').value = '';
    document.getElementById('precio').value = '';
    
    document.getElementById('Impuestos').selectedIndex = 0;

    document.getElementById('info').checked = false;
    document.getElementById('Ninguno').checked = false;
    document.getElementById('Transporte').checked = false;
    document.getElementById('Descuento').checked = false;

    const confidencialForm = document.getElementById('confidencialForm');
    if (confidencialForm) {
        confidencialForm.style.display = 'none';
    }
    
}