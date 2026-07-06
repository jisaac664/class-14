import { getPeople, createPeople, deletePeople, getPerson, updatePerson } from "../services/peopleService.js";
 
//Referenicas al TBODY
const tablasPersonas = document.getElementById("tablaPersonas");

//Referencias a elementos de la pagina
const frmPeople = document.getElementById("frmPeople");
const txtName = document.getElementById("txtName");
const txtEmail = document.getElementById("txtEmail");
const txtPhone = document.getElementById("txtPhone");
const btnGuardar = document.getElementById("btnGuardar");
const idPerson = document.getElementById("idPerson");
const btnCancelar = document.getElementById("btnCancelar");

 
//Funcion para mostrar a las peronas en la tablas
async function mostrarPersonas(){
    try{
        const personas = await getPeople();//Metodo que llama a la API y trae e JSON
       
        tablasPersonas.innerHTML = "";//Vaciamos la tabla
 
        personas.forEach((persona)=>{
            tablasPersonas.innerHTML += `
                <tr>
                    <td>${persona.id}</td>
                    <td>${persona.name}</td>
                    <td>${persona.email}</td>
                    <td>${persona.phone}</td>
                    <td> 
                        <button class="btn btn-danger  btn-sm"  onclick="borrarPersona(${persona.id})">Eliminar🗑️</button>
                        <button class="btn btn-warning  btn-sm" onclick="colocarDatosFormulario(${persona.id})">Editar✏️</button>
                    </td>
                 </tr>
            `;
        }
    );
    }
    catch(error){
        alert("No se pudieron cargar las persoas: " + error);
    }
}
 
//EventListener para dectetar si toda la pagina ya cargo
document.addEventListener("DOMContentLoaded", async function(){
    await mostrarPersonas()
}
);

//Function para agregar un nuevo registro
frmPeople.addEventListener("submit", async function(e){
    e.preventDefault(); //Envia que el formulario se envie

    const id = idPerson.value.trim(); // <--
    const name = txtName.value.trim();
    const email = txtEmail.value.trim();
    const phone = txtPhone.value.trim();

    if(name == "" || email == "" || phone == ""){
        alert("Debes llenar todos los campos");
        return; //Para evitar el envio de los datos
    }

    //Objeto que se enviara a la API
    const persona = {
        name: name,
        email: email,
        phone: phone
    };

    try{
        //Si el ID no esta vacio, estamos editando
        if (id != ""){
            await updatePerson(id, persona);
            alert("La persona se ha actualizado correctamente");
        }

        //Si el ID esta vacio
        else{
            await createPeople(persona); //Se envia el objeto al Service para ir a la API
            alert("La persona ha sido creada");
        }

        //Resetear el formulario
        limpiarFormulario();

        //Recargar la lista
        await mostrarPersonas();
    }
    catch(error){
        alert("No se pudo guardar a la persona: " + error);
    }

    //Recargar la lista con el nuevo registro
    await mostrarPersonas();

    limpiarFormulario();
}
);

function limpiarFormulario(){
    frmPeople.reset(); //Borrar los valores de los campos
    idPerson.value = ""; //Vaciamos el ID para evitar errores
    btnGuardar.textContent = "Guardar persona"; //Restaurar boton de guardar
    btnCancelar.classList.add("d-none"); //Escondemos de nuevo el boton
}

//Enlazar el boton de cancelar con limpiarFormulario
btnCancelar.addEventListener("click", limpiarFormulario);

//Funcion para borrar a una persona
async function borrarPersona(id){
    const confirmar = confirm("¿Desea eliminar a esta persona?");

    if(!confirmar){
        return; //Si la persona cancela, entonces detenemos la eliminacion
    }

    try{
        await deletePeople(id); //1
        alert("Se ha eliminado a la persona exitosamente"); //2
        limpiarFormulario(); //3
        await mostrarPersonas(); //4
    }
    catch(error){
        alert("No se pudo eliminar a la persona");
    }
}

//Funcion para cargar los datos de la persona en el formulario y editar
async function colocarDatosFormulario(id){
    try{
        const persona = await getPerson(id); //Traemos los datos de la persona

        //Colocamos los valores que vienen en el JSON dentro de los campos
        idPerson.value = persona.id;
        txtName.value = persona.name;
        txtEmail.value = persona.email;
        txtPhone.value = persona.phone;

        btnGuardar.textContent = "Actualizar persona"; //Se cambia el texto temporalmente
        btnCancelar.classList.remove("d-none"); //El boton cancelar aparece
    }
    catch (error){
        alert("Error al cargar los datos de la persona: " + error);
        console.error(error);
    }
}

window.borrarPersona = borrarPersona;
window.colocarDatosFormulario = colocarDatosFormulario;

