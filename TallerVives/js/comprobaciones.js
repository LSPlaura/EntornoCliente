    function comprobarDestinatario() {
        if (tipoUsuario.value === "usuario") {
            tipoUsuario.classList.remove('is-invalid');
            bloqueNombre.classList.remove('d-none');
            bloquePrimerApellido.classList.remove('d-none');
            bloqueSegundoApellido.classList.remove('d-none');
            bloqueNombreEmpresa.classList.add('d-none');


            const vNombre = comprobarNombre(nombre);
            const vPrimerApellido = comprobarNombre(primerApellido);
            const vSegundoApellido = ComprobarSegundoApellido();

            return vNombre && vPrimerApellido && vSegundoApellido;

        } else if (tipoUsuario.value === "empresaUsuario") {
            tipoUsuario.classList.remove('is-invalid');
            bloqueNombre.classList.add('d-none');
            bloquePrimerApellido.classList.add('d-none');
            bloqueSegundoApellido.classList.add('d-none');
            bloqueNombreEmpresa.classList.remove('d-none');
            
            return comprobarNombre(empresa);
        }

        tipoUsuario.classList.add('is-invalid');
        bloqueNombre.classList.add('d-none');
        bloquePrimerApellido.classList.add('d-none');
        bloqueSegundoApellido.classList.add('d-none');
        bloqueNombreEmpresa.classList.add('d-none');
        
        return false;
    }
    
    function comprobarNombre(nombre) 
    { 
        if (!isNombreValid(nombre.value)) {
            console.log("Validando campo:", nombre.id, "Valor:", nombre.value);
            nombre.classList.add('is-invalid');
            return false;
        } else {
            nombre.classList.remove('is-invalid');
            return true;
        }
    }

        function ComprobarSegundoApellido() {
            const apellido = segundoApellido;
            if(apellido.value === null || apellido.value === undefined || apellido.value.trim() === ""){
                apellido.classList.remove('is-invalid');
                return true;
            }
            if ((apellido.value.trim().length < 2 || apellido.value.trim().length > 100)) {
                apellido.classList.add('is-invalid');
                return false;
            } else {
                apellido.classList.remove('is-invalid');
                return true;
            }
    }

    function comprobarTipoDocumento() {
        if (tipoDocumento.value === "") {
            tipoDocumento.classList.add('is-invalid');
            return false;
        } else {
            tipoDocumento.classList.remove('is-invalid');
            return true;
        }
    }

    function comprobarDocumento() {
        if (!comprobarTipoDocumento()) {
            numDocumento.classList.add('is-invalid');
            return false;
        }
        const numero = numDocumento.value.trim();
        if (numero === "") {
            numDocumento.classList.add('is-invalid');
            return false;
        }

        let esValido = true;

        if (tipoDocumento.value === "NIF") {
            esValido = isNIFValid(numero);
        } else if (tipoDocumento.value === "NIE") {
            esValido = isNIEValid(numero);
        } else if (tipoDocumento.value === "CIF") {
            esValido = isCIFValid(numero);
        }

        if (!esValido) {
            numDocumento.classList.add('is-invalid');
            return false;
        } else {
            numDocumento.classList.remove('is-invalid');
            return true;
        }
    }

    function comprobarViaSeleccionada() {
     if(tipoVia.value === "") {
        tipoVia.classList.add('is-invalid');
        return false;
     } else {
        tipoVia.classList.remove('is-invalid');
        return true;
     }
  }

    function comprobarNombreVia() {
        if (!isNombreValid(nombreVia.value)) {
            nombreVia.classList.add('is-invalid');
            return false;
        } else {
            nombreVia.classList.remove('is-invalid');
            return true;
        }
    }

    function comprobarNumeroVivienda() {
        if (numeroVivienda.value.trim() === "") {
            numeroVivienda.classList.add('is-invalid');
            return false;
        }
        if (isNaN(Number(numeroVivienda.value.trim()))) {
            numeroVivienda.classList.add('is-invalid');
            return false;
        }
        if (!isLongitudValid(numeroVivienda.value, 5)) {
            numeroVivienda.classList.add('is-invalid');
            return false;
        } else {
            numeroVivienda.classList.remove('is-invalid');
            return true;
        }
    }

    function comprobarBloqueVivienda() 
    {
        if (bloqueVivienda.value === null || bloqueVivienda.value === undefined || bloqueVivienda.value.trim() === "") {
            bloqueVivienda.classList.remove('is-invalid');
            return true;
        }
        if (!isLongitudValid(bloqueVivienda.value, 5)) {
            bloqueVivienda.classList.add('is-invalid');
            return false;
        } else {
            bloqueVivienda.classList.remove('is-invalid');
            return true;
        }
    }

    function comprobarPlantaVivienda() {
        if (plantaVivienda.value === null || plantaVivienda.value === undefined || plantaVivienda.value.trim() === "") {
            plantaVivienda.classList.remove('is-invalid');
            return false;
        }
        if (!isLongitudValid(plantaVivienda.value, 5)) {
            plantaVivienda.classList.add('is-invalid');
            return false;
        } else {
            plantaVivienda.classList.remove('is-invalid');
            return true;
        }
    }

    function comprobarCodigoPostal() {
        const esValido = isCodigoPostalValid(codigoPostal.value) && autoCompletarProvinciaPorCP();
        if (!esValido) {
            codigoPostal.classList.add('is-invalid');
            return false;
        } else {
            codigoPostal.classList.remove('is-invalid');
            return true;
        }
    }

    function comprobarTelefono() {
        if (!isTelefonoValid(telefono.value)) {
            telefono.classList.add('is-invalid');
            return false;
        } else {
            telefono.classList.remove('is-invalid');
            return true;
        }
    }

    function comprobarEmail() {
        if (!isEmailValid(email.value)) {
            email.classList.add('is-invalid');
            return false;
        } else {
            email.classList.remove('is-invalid');
            return true;
        }
    }

    function comprobarCaptcha() {
        if (!isCaptchaValid(captcha.value.trim(), 8, 3)) {
            console.log("Captcha inválido:", captcha.value);
            captcha.classList.add('is-invalid');
            return false;   
        } else {
            console.log("Captcha válido:", captcha.value);
            captcha.classList.remove('is-invalid');
            return true;
        }
    }

     function comprobarDireccion(){
        if (direccion.value.trim() === "" || direccion.value.trim().length > 150) {
            direccion.classList.add('is-invalid');
            return false;
        }else {
            direccion.classList.remove('is-invalid');
            return true;
        }
    }

    function comprobarFechaVuelta() {
        if (checkEnvioVuelta.checked) {
            if (fechaVuelta.value.trim() === "" || !isFechaValida(fechaVuelta.value)) {
                fechaVuelta.classList.add('is-invalid');
                return false;
            } 
            else if (!isFechaSuperiorA7Dias(fechaVuelta.value)) {
                fechaVuelta.classList.add('is-invalid');
                return false;
            }
            else {
                fechaVuelta.classList.remove('is-invalid');
                return true;
            }
        } else {
           fechaVuelta.classList.remove('is-invalid');
           return true;
        }
    }

    function comprobarSeguro() {
        if (checkSeguro.checked) {
            if (importeSeguro.value.trim() === "" || !isDineroValid(importeSeguro.value)) {
                importeSeguro.classList.add('is-invalid');
                return false;
            } else {
                importeSeguro.classList.remove('is-invalid');
                return true;
            }
        } else {
            importeSeguro.classList.remove('is-invalid');
            return true;
        }
    }

    function comprobarReembolso() {
        if (checkReembolso.checked) {
            const impVacio = importeReembolso.value.trim() === "";
            const ibanVacio = iban.value.trim() === "";

            const importeValido = !impVacio && isDineroValid(importeReembolso.value);
            const ibanValido = !ibanVacio && isIBANValid(iban.value);

            if (!importeValido) {
                importeReembolso.classList.add('is-invalid');
            } else {
                importeReembolso.classList.remove('is-invalid');
            }

            if (!ibanValido) {
                iban.classList.add('is-invalid');
            } else {
                iban.classList.remove('is-invalid');
            }

            return importeValido && ibanValido;
        } else {
            importeReembolso.classList.remove('is-invalid');
            iban.classList.remove('is-invalid');
            return true;
        }
    }