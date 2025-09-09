export default function nivelRiesgo(edad, respuesta) {
    if (edad >= 40 && edad <= 60 && respuesta === true) {
        console.log("Riesgo moderado");
    } else if (edad > 60 || respuesta === true) {
        console.log("Alto riesgo");
    } else {
        console.log("Bajo riesgo");
    }
}