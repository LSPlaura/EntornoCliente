 /* ==========================================
     3. FUNCIONES DE COMPROBACIÓN ESPECÍFICAS
     ========================================== */
     function isNombreValid(string){
        if (isStringValid(string) === false) {
            return false;
        }
        else if(string.trim().length < 2 || string.trim().length > 100)
        {
            return false;
        }
        return true
     }

     function isTelefonoValid(string){
        if (isStringValid(string) === false) {
            return false;
        }
        var telefono = string.trim();
        return isRegexValid(telefono, new RegExp("^[679]\\d{8}$"));
     }

     function isEmailValid(string){
        //Email es opcional
        //en este caso se comprueba si email está vacío
        // si lo está es válido
        if (isStringValid(string) === false) {
            return true;
        }
        var email = string.trim();
        return isRegexValid(email, /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/);
     }

     //sirve para Número, Bloque y Escalera
     function isLongitudValid(string, longitud){
        if(isStringValid(string) === false)
        {
            return false;
        }

        if(string.trim().length > longitud) {
            return false;
        }
        return true
     }

     function isCodigoPostalValid(string){
        if(isStringValid(string) === false)
        {
            return false;
        }
       return isRegexValid(string, new RegExp("^[0-9]{5}$"));
     }

     function isDatoValid(string){
        if(isStringValid(string) === false)
        {
            return false;
        }
        if (isRegexValid(string, new RegExp("^[0-9]+(\\.\\d{1,2})?$"))) {
            return true;
        }
        return false;
     }

     function isPesoValid(string){
        if(isStringValid(string) === false)
        {
            return false;
        }
        return isRegexValid(string, new RegExp("^[0-9]+(\\.\\d{1,2})?$"));
     }

     function isDineroValid(string){
        if(isStringValid(string) === false)
        {
            return false;
        }
        return isRegexValid(string, new RegExp("^[0-9]+(\\.\\d{1,2})?$"));
     }

    // 1. VALIDACIÓN DE NIF
   function isNIFValid(string) {
        string = limpiarString(string);
        if (!/^\d{8}[A-Z]$/.test(string)) {
            return false;
        }
        var letrasNIF = "TRWAGMYFPDXBNJZSQVHLCKE";
        var numero = parseInt(string.substring(0, 8), 10);
        var letraCalculada = letrasNIF[numero % 23];
        var letraProporcionada = string.charAt(8);
        return letraCalculada === letraProporcionada;
    }

    function isNIEValid(string) {
        string = limpiarString(string);
        if (!/^[XYZ]\d{7}[A-Z]$/.test(string)) {
            return false;
        }
        var letrasNIF = "TRWAGMYFPDXBNJZSQVHLCKE";
        var primerCaracter = string.charAt(0);
        var numeroInicio = 0;
        if (primerCaracter === 'Y') numeroInicio = 1;
        else if (primerCaracter === 'Z') numeroInicio = 2;

        var numeroStr = numeroInicio + string.substring(1, 8);
        var numero = parseInt(numeroStr, 10);
        var letraCalculada = letrasNIF[numero % 23];
        var letraProporcionada = string.charAt(8);
        return letraCalculada === letraProporcionada;
    }

    function isCIFValid(string) {
        string = limpiarString(string);
        if (!/^[ABCDEFGHJNPQRSUVW]\d{7}[0-9A-J]$/.test(string)) {
            return false;
        }
        var sumaPares = 0;
        var sumaImpares = 0;
        var letrasControl = "JABCDEFGHI";
        
        for (var i = 1; i <= 6; i += 2) {
            sumaPares += parseInt(string.charAt(i), 10);
        }
        for (var i = 2; i <= 6; i += 2) {
            var doble = parseInt(string.charAt(i), 10) * 2;
            sumaImpares += (doble < 10) ? doble : (doble - 9);
        }

        var sumaTotal = sumaPares + sumaImpares;
        var unidad = sumaTotal % 10;
        var digitoControlCalculado = (unidad === 0) ? 0 : (10 - unidad);
        var letraControlCalculada = letrasControl[digitoControlCalculado];

        var primerChar = string.charAt(0);
        var ultimoChar = string.charAt(8);

        if ("ABEH".indexOf(primerChar) !== -1) {
            return ultimoChar == digitoControlCalculado;
        } else if ("KPQSVW".indexOf(primerChar) !== -1) {
            return ultimoChar === letraControlCalculada;
        } else {
            return (ultimoChar == digitoControlCalculado) || (ultimoChar === letraControlCalculada);
        }
    }

     function isFechaValida(string) {
        if (isStringValid(string) === false) {
            return false;
        }
        if (!isRegexValid(string.trim(), /^(0[1-9]|[12]\d|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/)) {
            return false;
        }
        const [day, month, year] = string.split('/').map(Number);
        const fecha = new Date(year, month - 1, day);
        return fecha.getFullYear() === year &&
            fecha.getMonth() === month - 1 &&
            fecha.getDate() === day;
    }

     function isFechaSuperiorA7Dias(string) {
        const [day, month, year] = string.split('/').map(Number);
        const fecha = new Date(year, month - 1, day);
        const hoy = new Date();
        const fechaLimite = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() + 7);

        return fecha > fechaLimite;
    }

     function isIBANValid(string) {
        if (isStringValid(string) === false) {
            return false;
        }
        return isRegexValid(string.trim(), new RegExp("^ES\\d{22}$"));
    }

     function calcularPesoVolumetrico() {
        const anchoVal = parseFloat(ancho.value);
        const largoVal = parseFloat(largo.value);
        const altoVal = parseFloat(alto.value);

        if (!isNaN(anchoVal) && !isNaN(largoVal) && !isNaN(altoVal)) {
            const pesoVol = (anchoVal * largoVal * altoVal) / 5000;
            pesoVolumetrico.value = formatearADecimal(pesoVol, 2);
        } else {
            pesoVolumetrico.value = "";
        }
    }