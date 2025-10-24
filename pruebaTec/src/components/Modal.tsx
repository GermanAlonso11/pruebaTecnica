import  React ,{ useState } from "react";
//No olvidar instalar axios con: npm istall axios
import axios from 'axios';
//No olvidar instalar sweetalert2 con: npm install sweetalert2
import Swal from "sweetalert2";

const CrearDatos = () => {
    const [nuevosDatos, setNuevosDatos] = useState('')

    const manejarCreacion = async () => {
        try{
            await axios.post('https://dummyjson.com/products/add', {nuevosDatos});
            Swal.fire({
                icon: 'success',
                title: 'Datos creados exitosamente',
                showConfirmButton: false,
                timer: 1500
            });
        } catch (error) {
            console.error('Error creando datos: ', error)
        }
    }

    return(
    <div class="modalContainer">
        <h2>Crear nuevo producto</h2>
        <input type="text" value={nuevosDatos} onChange={(e) => setNuevosDatos(e.target.value)}/>
        <button onClick={manejarCreacion}>Crear</button>
    </div>
)
};

export default CrearDatos;