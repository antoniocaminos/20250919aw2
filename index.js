/* zona de importaciones */
import express from 'express';
import dayjs from 'dayjs';

/* configuración inicial */
const  app = express();

/* definir  el pueto */
const PORT = 3000;

/* formatear la hora con dayjs */
const ahora = dayjs().format('DD-MM-YYYY HH:mm:ss');

// 🎭 BASE DE DATOS EN MEMORIA (array de objetos)
// Datos de ejemplo: array de personajes de Los Simpson con diversas propiedades
const personajes = [
    { id: 8, nombre: "Ned Flanders", edad: 60, ocupacion: "Dueño de la tienda zurditos", sexo: "Masculino", vive: true, personalidad: "Religioso, optimista y amable con todos" },
    { id: 9, nombre: "Maude Flanders", edad: 43, ocupacion: "Ama de casa", sexo: "Femenino", vive: false, personalidad: "Devota, servicial, maternal y comprensiva" },
    { id: 10, nombre: "Milhouse Van Houten", edad: 10, ocupacion: "Estudiante", sexo: "Masculino", vive: true, personalidad: "Inseguro, ingenuo, buen amigo y obediente" },
    { id: 11, nombre: "Krusty el Payaso", edad: 59, ocupacion: "Payaso y conductor de TV", sexo: "Masculino", vive: true, personalidad: "Cínico, sarcástico, egoísta pero carismático" },
    { id: 12, nombre: "Seymour Skinner", edad: 44, ocupacion: "Director de la primaria de Springfield", sexo: "Masculino", vive: true, personalidad: "Estricto, rígido, obediente a su madre" },
    { id: 13, nombre: "Edna Krabappel", edad: 41, ocupacion: "Maestra de primaria", sexo: "Femenino", vive: false, personalidad: "Cínica, irónica, desilusionada pero dedicada" },
    { id: 14, nombre: "Moe Szyslak", edad: 48, ocupacion: "Cantinero", sexo: "Masculino", vive: true, personalidad: "Amargado, solitario, sarcástico y sensible" },
    { id: 15, nombre: "Barney Gómez", edad: 40, ocupacion: "Desempleado", sexo: "Masculino", vive: true, personalidad: "Ebrio habitual, simpático y con talento oculto" },
    { id: 16, nombre: "Apu Nahasapeemapetilon", edad: 44, ocupacion: "Dueño del mini super", sexo: "Masculino", vive: true, personalidad: "Trabajador, servicial, con valores familiares" },
    { id: 17, nombre: "Montgomery Burns", edad: 104, ocupacion: "Dueño de la planta nuclear", sexo: "Masculino", vive: true, personalidad: "Avaricioso, despiadado y manipulador" },
    { id: 18, nombre: "Waylon Smithers", edad: 40, ocupacion: "Asistente personal de Burns", sexo: "Masculino", vive: true, personalidad: "Leal, servicial, obediente y reprimido" },
    { id: 19, nombre: "Clancy Wiggum", edad: 43, ocupacion: "Jefe de policía", sexo: "Masculino", vive: true, personalidad: "Torpe, perezoso, comilón pero bonachón" },
    { id: 20, nombre: "Ralph Wiggum", edad: 8, ocupacion: "Estudiante", sexo: "Masculino", vive: true, personalidad: "Inocente, ingenuo, gracioso sin quererlo" }
];

/* Nidddelwares */
app.use(express.json());

/* definir rutas */

app.get('/personajes', (req, res) => {
    res.json(personajes);
});

/* endpint para traerlos ordenados */
app.get('/personajes/ordenados', (req, res) => {
    const personajesOrdenados = [...personajes].sort((a, b) => 
        a.nombre.localeCompare(b.nombre), "es", { sensitivity: 'base' });
    res.status(200).json(personajesOrdenados);
});
/* endpiont para traerlos ordenados por id (by params) */
app.get('/personajes/:id', (req, res) => {

    const id = req.params.id;
    
    const personaje = personajes.find(personaje => personaje.id == id)

    if(personaje){
        res.json(personaje);
    } else {
        res.status(404).json({ error: 'Personaje no encontrado' });
    }
});

/* iniciar el servidor */
app.listen(PORT, () => {
    console.log(`🚀 Server is alive at http://localhost:${PORT}`);
    console.log(`⏰ Server time: ${ahora}`);    
});