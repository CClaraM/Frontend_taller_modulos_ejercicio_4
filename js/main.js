import nivelRiesgo from './utilidades.js';
const btnConsultar = document.getElementById("btnConsultar");

btnConsultar.addEventListener("click",
    function(){
        async function getDatos() {
            const {value: formValues } = await Swal.fire({
                title: 'Ingresa los datos',
                html: `
                <label for="txtNumero" class="fw-bold">Ingrese su edad</label>
                <input id="txtNumero" type="number" min="0" step="any" class="form-control" placeholder="Ingrese su edad">
                <select id="booleano" class="form-select">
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
                nivelRiesgo(formValues.Edad,formValues.Booleano);
            }
        }
        getDatos();
    }
)