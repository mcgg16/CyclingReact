// My info!
interface propAbout {
  name: string; 
  lastName: string; 
  age: number; 
  major: string; // Carrera 
  college: string; // Where I study
}

function About(prop: propAbout) {
    return (
        <div className="p-4 shadow-md bg-blue-50 rounded-lg">
            <h1 className="text-3xl font-extrabold pb-2">Mi perfil ciclista</h1>
            <h2 className="text-xl pb-0.5">Soy {prop.name} {prop.lastName}</h2>
            <p className="text-base">Actualmente tengo {prop.age} años y estudio {prop.major} en {prop.college}. Antes de ir a clases, me gusta salir a la bici para empezar el día bien :D. En general, entreno con pesas el lunes, entrenamiento en una bici estacionaria el martes, miércoles bici de montaña, jueves ruta, viernes core y el sábado y domingo alterno entre bici de montaña y ruta.</p>
        </div>
    ); 
}

export default About;