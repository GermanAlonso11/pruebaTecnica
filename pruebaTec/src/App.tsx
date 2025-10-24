

import React, {useState, useEffect} from 'react'
import './App.css'
import CrearDatos  from "./components/Modal";



function App() {
  const [datos, setDatos] = useState([])
  const [paginaActual, setPaginaActual] = useState(1)
  const [itemsPorPagina, setItemsPagina] = useState(10)

    useEffect(() => {
        fetch(`https://dummyjson.com/products?page=${paginaActual}&limit=${itemsPorPagina}`)
        .then(res => res.json())
        .then(datos => setDatos(datos))
        .catch(error => console.log(error))
    }, [paginaActual, itemsPorPagina]);

    const paginasTotales = Math.ceil(DataTransfer.length / itemsPorPagina)
    const indexInicial = (paginaActual -1) * itemsPorPagina;
    const indexFinal = indexInicial + itemsPorPagina;
    const itemsActuales = datos.products ? datos.products.slice (indexInicial, indexFinal) : [];

    
  return (
    <div class="mainContainer">
      <CrearDatos />

      {itemsActuales.map(item => (
        <div key={item.id}>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </div>
        
      ))}

          <div>
            {Array.from({length: paginasTotales}) .map((_,index) => (
              <button key={index} onClick={() => setPaginaActual(index + 1)}>
                {index + 1}
              </button>
            ))}
          </div>
    </div>
  )
}

export default App;
