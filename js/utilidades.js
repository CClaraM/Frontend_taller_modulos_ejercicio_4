export default function nivelRiesgo(edad, respuesta) {
    let result=[];
    result.push("PersonaXX");
    result.push(edad);
    if (respuesta){result.push("Si");} else {result.push("No");}

    if (edad >= 40 && edad <= 60 && respuesta === true) {
        result.push("Riesgo moderado");
        console.log(result[3]);
    } else if (edad > 60 || respuesta === true) {
        result.push("Alto riesgo");
        console.log(result[3]);
    } else {
        result.push("Bajo riesgo");
        console.log(result[3]);
    }
    return result 
}