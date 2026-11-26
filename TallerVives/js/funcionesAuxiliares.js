/* ==========================================
     1. FUNCIONES BASE Y AUXILIARES DE VALIDACIÓN
     ========================================== */

    function formatearADecimal(numero, decimales) {
        return parseFloat(numero).toFixed(decimales);
    }

      function isRegexValid(string, regex){
        var str = string.trim();
        if (!regex.test(str)) {
            return false;
        }
        return true
     }

     function isStringValid(string){
        if(string === null || string === undefined || string.trim() === "")
        {
            return false;
        }
        return true
     }

    function limpiarString(string) {
        if (typeof string !== "string") return "";
        return string.trim().toUpperCase();
    }