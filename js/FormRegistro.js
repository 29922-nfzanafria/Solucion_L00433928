document.addEventListener('DOMContentLoaded',function(){
    const checkpropietario = document.getElementById('Propietario')
    const checktercero = document.getElementById('tercero')
    const EnviarDatos = document.getElementById('sendDatos')
    const FormConfidencial = document.getElementById('form-tercero')

    checkpropietario.addEventListener('change', function() {
        EnviarDatos.disabled = !this.checked; 
    });
    checktercero.addEventListener('change', function() {
        if(this.checked){
            FormConfidencial.style.display='block'
        }else{
            FormConfidencial.style.display='none'
        }
    });
})