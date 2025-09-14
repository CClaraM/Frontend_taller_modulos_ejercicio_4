import nivelRiesgo from './utilidades.js';
const btnConsultar = document.getElementById("btnConsultar");

btnConsultar.addEventListener("click",
    function(){
        async function getDatos() {
            const {value: formValues } = await Swal.fire({
                title: 'Ingresa los datos',
                html: `
                <label for="txtNumero" class="fw-bold">Ingrese su edad</label>
                <input id="txtNumero" type="number" min="0" step="any" class="form-control" placeholder="Ingrese su edad" style="margin-top: 20px;">
                <select id="booleano" class="form-select" style="margin-top: 20px;">
                    <option value="">-- Sufre de enfermedades previas? --</option>
                    <option value="true">Sí</option>
                    <option value="false">No</option>
                </select>
                `,
                focusConfirm: false,
                showCancelButton: true,
                preConfirm: () => {
                    const edad = document.getElementById("txtNumero").value;
                    const bool = document.getElementById("booleano").value;

                    if (!edad || bool === "") {
                        Swal.showValidationMessage("Debes ingresar una edad y responder la pregunta");
                        return false;
                    }
                    return {
                        Edad: parseInt(edad),
                        Booleano: bool === "true" // convierte a boolean
                    }
                }
            });

            if (formValues) {
                console.log("edad: ", formValues.Edad);
                console.log("respuesta: ", formValues.Booleano);
                const result =  nivelRiesgo(formValues.Edad,formValues.Booleano);
                if (result[3]=="Bajo riesgo"){
                    Swal.fire("Buen trabajo",`Su resultado es ${result[3]}` ,"success");
                } else if (result[3]=="Riesgo moderado"){
                    Swal.fire("Observaciones",`Su resultado es ${result[3]}` ,"warning");
                } else {
                    Swal.fire("Precaucion",`Su resultado es ${result[3]}` ,"error");
                }

                let fila = document.createElement("tr");
                result.forEach(item =>{
                    let columna = document.createElement("td");
                    columna.textContent=item
                    fila.appendChild(columna);
                });
                let lista = document.getElementById("lista");
                lista.appendChild(fila);
            }
        }
        getDatos();
    }
)