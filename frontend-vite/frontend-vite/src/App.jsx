import { useState, useEffect } from 'react'
import axios from 'axios'

// Проверьте порт бэкенда в файле backend/Properties/launchSettings.json
const API_URL = 'http://localhost:5085/api/cars';

function App() {
  const [cars, setCars] = useState([])
  const [newCar, setNewCar] = useState({ id: 0, name: '', price: 0 })

  const loadCars = async () => {
    try {
      const res = await axios.get(API_URL)
      setCars(res.data)
    } catch (err) {
      console.error("Ошибка загрузки:", err)
    }
  }

  useEffect(() => {
    loadCars()
  }, [])

  const addCar = async () => {
    await axios.post(API_URL, newCar)
    loadCars()
  }

  const deleteCar = async (id) => {
    await axios.delete(`${API_URL}/${id}`)
    loadCars()
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Vite + .NET API (Cars)</h1>
      <div style={{ marginBottom: '20px' }}>
        <input type="number" placeholder="ID" onChange={e => setNewCar({...newCar, id: parseInt(e.target.value)})} />
        <input type="text" placeholder="Name" onChange={e => setNewCar({...newCar, name: e.target.value})} />
        <input type="number" placeholder="Price" onChange={e => setNewCar({...newCar, price: parseFloat(e.target.value)})} />
        <button onClick={addCar}>Add Car</button>
      </div>

      <ul>
        {cars.map(car => (
          <li key={car.id} style={{ marginBottom: '10px' }}>
            <strong>{car.name}</strong> — ${car.price} 
            <button onClick={() => deleteCar(car.id)} style={{ marginLeft: '10px' }}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App