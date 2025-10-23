function validar(btn){
    let email = document.getElementById('email').value
    let telefono = document.getElementById('phone').value
    
    let esValido = true;

    let validarEmail=/^[a-z][\w.-]+@\w[\w.-]+\.[\w.-]*[a-z][a-z]$/i;

    if(!validarEmail.test(email)){
        alert("Error: El Email ingresado no cumple con el formato requerido ");
        document.getElementById('email').focus();
        esValido = false;
        return false;
    }

    let numeros=/^\d+$/;

    if(telefono.length != 10 || !numeros.test(phone)){
        alert("Error: El Telefono debe contener 10 numeros");
        document.getElementById('phone').focus();
        esValido = false;
        return false;
    }

    btn.disabled = true;
    btn.value = "Enviando datos ……....";
    btn.form.submit();
    
    return true;
}