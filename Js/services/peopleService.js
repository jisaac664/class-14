//Una constante donde Almacenamos una URL del EndPoint
const API_URL = "https://retoolapi.dev/xRg4zj/people";

//Referencias a elementos de la pagina

 
//Fuction para obteer daos por GET
export async function getPeople(){
    try{
        //Llamado a la API
        const repuesta = await fetch(API_URL);//GET por defecto
 
        //Validamos si hubo error en la llamada a la API
        if(!repuesta.ok){
            throw new Error("Error al obtener personas");
        }
 
        const personas = await repuesta.json();//Convertimos a JSON
        return personas;//Enviamos el JSON al controller
    }
    catch(error){
        console.error("Error al cargar las personas");
        throw error;//Propagar la ecepcion al siguiente try-catch
    }
}

export async function createPeople(persona){
    try{
        const respuesta = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            }, 
            body: JSON.stringify(persona)
        });

        if(!respuesta.ok){
            throw new Error("Error al crear la persona");
        }

        const nuevaPersona = await respuesta.json(); 
        return nuevaPersona; //Retornamos los datos de la persona creada
    }
    catch(error) {
        console.error("Error al crear persona: " + error);
        throw error;
    }
}

export async function deletePeople(id){
    try{
        const respuesta = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        }          
        );

        if(!respuesta.ok){
            throw new Error('Error al eliminar la persona');
        }

        return true; //Avisamos al controller que si se eliminó
    }
    catch(error){
        console.error("Error al eliminar a la persona: " + error);
        throw error;
    }
}

export async function getPerson(id){
    try{
        //Llamado a la API
        const repuesta = await fetch(`${API_URL}/${id}`);//GET por defecto
 
        //Validamos si hubo error en la llamada a la API
        if(!repuesta.ok){
            throw new Error("Error al obtener a la persona");
        }
 
        const personas = await repuesta.json();//Convertimos a JSON
        return personas;//Enviamos el JSON al controller
    }
    catch(error){
        console.error("Error al cargar a la persona");
        throw error;//Propagar la ecepcion al siguiente try-catch
    }
}

export async function updatePerson(id, persona){
    try{
        const respuesta = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(persona)
        });

        if(!respuesta.ok){
            throw new Error("Error al actualizar a la persona " + respuesta.statusText);
        }

        const personaActualizada = await respuesta.json();
        return personaActualizada; //Retornar la persona actualizada al controller
        
    }
    catch (error){
        console.error(error);
    }
}

