/*===================================================
� Ejercicio 2: Verificación de Edad para Suscripción
====================================================*/


const verificarEdad = (edad) => {

    return new Promise((resolver, rechazar) => {

        setTimeout(() => {
            if (edad >= 18) {
                resolver(`Acceso Concedido. Bienvenido a la plataforma`);
            }
            if (edad < 18) {
                rechazar(`Acceso denegado. Registro permitido solo para mayores de edad`);
            }
        },1000)
    });
};


/*=======================================================
    CONSUMIR PROMESA FORMA TRIDICIONAL CON THEN Y CATCH
=========================================================*/
//true = resolve || PRUEBAS
verificarEdad(25)
.then((resultado)=>{console.log(resultado)})
.catch((error)=>{console.log(error)})

//false=reject || PRUEBAS
verificarEdad(15)
.then((resultado)=>{console.log(resultado)})
.catch((error)=>{console.log(error)})