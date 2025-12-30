import { useState, useEffect } from 'react'

const CARS_URL = 'http://localhost:5085/api/cars'
const ENGINE_URL = 'http://localhost:5085/api/enginedetails'
const BODY_URL = 'http://localhost:5085/api/bodydetails'
const DECOR_URL = 'http://localhost:5085/api/decors'
const ELECTRICAL_URL = 'http://localhost:5085/api/electricaldetails'

function App() {
  const [view, setView] = useState('cars')
  
  const [cars, setCars] = useState([])
  const [newCar, setNewCar] = useState({ name: '', price: 0 })
  const [editingCarId, setEditingCarId] = useState(null)
  const [editCar, setEditCar] = useState({ name: '', price: 0 })
  
  const [engines, setEngines] = useState([])
  const [newEngine, setNewEngine] = useState({ name: '', price: '', carId: 0 })
  const [editingEngineId, setEditingEngineId] = useState(null)
  const [editEngine, setEditEngine] = useState({ name: '', price: '', carId: 0 })

  const [bodies, setBodies] = useState([])
  const [newBody, setNewBody] = useState({ name: '', price: '', carId: 0 })
  const [editingBodyId, setEditingBodyId] = useState(null)
  const [editBody, setEditBody] = useState({ name: '', price: '', carId: 0 })

  const [decors, setDecors] = useState([])
  const [newDecor, setNewDecor] = useState({ name: '', price: '' })
  const [editingDecorId, setEditingDecorId] = useState(null)
  const [editDecor, setEditDecor] = useState({ name: '', price: '' })

  const [electricals, setElectricals] = useState([])
  const [newElectrical, setNewElectrical] = useState({ name: '', price: '', carId: 0 })
  const [editingElectricalId, setEditingElectricalId] = useState(null)
  const [editElectrical, setEditElectrical] = useState({ name: '', price: '', carId: 0 })

  const fetchData = async (url, setter) => {
    try {
      const res = await fetch(url)
      const data = await res.json()
      setter(data)
    } catch (err) {
      console.error("Ошибка:", err)
    }
  }

  const loadCars = () => fetchData(CARS_URL, setCars)
  const loadEngines = () => fetchData(ENGINE_URL, setEngines)
  const loadBodies = () => fetchData(BODY_URL, setBodies)
  const loadDecors = () => fetchData(DECOR_URL, setDecors)
  const loadElectricals = () => fetchData(ELECTRICAL_URL, setElectricals)

  useEffect(() => {
    loadCars()
    loadEngines()
    loadBodies()
    loadDecors()
    loadElectricals()
  }, [])

  const getCarName = (carId) => {
    const car = cars.find(c => c.id === carId)
    return car ? car.name : `ID: ${carId}`
  }

  const addCar = async () => {
    await fetch(CARS_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newCar)
    })
    setNewCar({ name: '', price: 0 })
    loadCars()
  }

  const updateCar = async (id) => {
    await fetch(`${CARS_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, ...editCar })
    })
    setEditingCarId(null)
    loadCars()
  }

  const deleteCar = async (id) => {
    await fetch(`${CARS_URL}/${id}`, { method: 'DELETE' })
    loadCars()
  }

  const startEditCar = (car) => {
    setEditingCarId(car.id)
    setEditCar({ name: car.name, price: car.price })
  }

  const addEngine = async () => {
    await fetch(ENGINE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newEngine)
    })
    setNewEngine({ name: '', price: '', carId: 0 })
    loadEngines()
  }

  const updateEngine = async (id) => {
    await fetch(`${ENGINE_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, ...editEngine })
    })
    setEditingEngineId(null)
    loadEngines()
  }

  const deleteEngine = async (id) => {
    await fetch(`${ENGINE_URL}/${id}`, { method: 'DELETE' })
    loadEngines()
  }

  const startEditEngine = (engine) => {
    setEditingEngineId(engine.id)
    setEditEngine({ name: engine.name, price: engine.price, carId: engine.carId })
  }

  const addBody = async () => {
    await fetch(BODY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newBody)
    })
    setNewBody({ name: '', price: '', carId: 0 })
    loadBodies()
  }

  const updateBody = async (id) => {
    await fetch(`${BODY_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, ...editBody })
    })
    setEditingBodyId(null)
    loadBodies()
  }

  const deleteBody = async (id) => {
    await fetch(`${BODY_URL}/${id}`, { method: 'DELETE' })
    loadBodies()
  }

  const startEditBody = (body) => {
    setEditingBodyId(body.id)
    setEditBody({ name: body.name, price: body.price, carId: body.carId })
  }

  const addDecor = async () => {
    await fetch(DECOR_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newDecor)
    })
    setNewDecor({ name: '', price: '' })
    loadDecors()
  }

  const updateDecor = async (id) => {
    await fetch(`${DECOR_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, ...editDecor })
    })
    setEditingDecorId(null)
    loadDecors()
  }

  const deleteDecor = async (id) => {
    await fetch(`${DECOR_URL}/${id}`, { method: 'DELETE' })
    loadDecors()
  }

  const startEditDecor = (decor) => {
    setEditingDecorId(decor.id)
    setEditDecor({ name: decor.name, price: decor.price })
  }

  const addElectrical = async () => {
    await fetch(ELECTRICAL_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newElectrical)
    })
    setNewElectrical({ name: '', price: '', carId: 0 })
    loadElectricals()
  }

  const updateElectrical = async (id) => {
    await fetch(`${ELECTRICAL_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, ...editElectrical })
    })
    setEditingElectricalId(null)
    loadElectricals()
  }

  const deleteElectrical = async (id) => {
    await fetch(`${ELECTRICAL_URL}/${id}`, { method: 'DELETE' })
    loadElectricals()
  }

  const startEditElectrical = (electrical) => {
    setEditingElectricalId(electrical.id)
    setEditElectrical({ name: electrical.name, price: electrical.price, carId: electrical.carId })
  }

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          background: #0a0a0a;
          color: #e0e0e0;
        }
        .container {
          max-width: 1000px;
          margin: 0 auto;
          padding: 40px 20px;
        }
        h1 {
          font-size: 32px;
          font-weight: 300;
          margin-bottom: 40px;
          color: #fff;
        }
        .tabs {
          display: flex;
          gap: 8px;
          border-bottom: 1px solid #222;
          margin-bottom: 30px;
        }
        .tab {
          padding: 12px 20px;
          background: none;
          border: none;
          color: #666;
          cursor: pointer;
          font-size: 14px;
          border-bottom: 2px solid transparent;
          transition: all 0.2s;
        }
        .tab:hover {
          color: #aaa;
        }
        .tab.active {
          color: #fff;
          border-bottom-color: #fff;
        }
        .form {
          display: flex;
          gap: 12px;
          margin-bottom: 24px;
        }
        input, select {
          padding: 10px 14px;
          background: #1a1a1a;
          border: 1px solid #2a2a2a;
          border-radius: 6px;
          color: #e0e0e0;
          font-size: 14px;
          outline: none;
        }
        input:focus, select:focus {
          border-color: #3a3a3a;
        }
        input[type="text"] {
          flex: 1;
        }
        input[type="number"] {
          width: 120px;
        }
        select {
          width: 160px;
        }
        button {
          padding: 10px 20px;
          background: #2a2a2a;
          border: none;
          border-radius: 6px;
          color: #e0e0e0;
          font-size: 14px;
          cursor: pointer;
          transition: background 0.2s;
        }
        button:hover {
          background: #333;
        }
        .item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px;
          background: #1a1a1a;
          border: 1px solid #222;
          border-radius: 6px;
          margin-bottom: 8px;
        }
        .item span:first-of-type {
          flex: 1;
          font-size: 14px;
        }
        .item span.price {
          color: #888;
          font-size: 14px;
        }
        .item span.meta {
          color: #555;
          font-size: 12px;
        }
        .item input {
          padding: 6px 10px;
          font-size: 14px;
        }
        .item input[type="text"] {
          flex: 1;
        }
        .item input[type="number"] {
          width: 100px;
        }
        .item select {
          width: 130px;
          padding: 6px 10px;
          font-size: 14px;
        }
        .btn-edit {
          color: #666;
          background: transparent;
          padding: 6px 12px;
        }
        .btn-edit:hover {
          color: #aaa;
          background: transparent;
        }
        .btn-delete {
          color: #d44;
          background: transparent;
          padding: 6px 12px;
        }
        .btn-delete:hover {
          color: #f66;
          background: transparent;
        }
        .btn-save {
          color: #4d4;
          background: transparent;
          padding: 6px 12px;
        }
        .btn-save:hover {
          color: #6f6;
          background: transparent;
        }
        .btn-cancel {
          color: #666;
          background: transparent;
          padding: 6px 12px;
        }
        .btn-cancel:hover {
          color: #888;
          background: transparent;
        }
      `}</style>
      
      <div className="container">
        <h1>Car Management</h1>
        
        <div className="tabs">
          {['cars', 'engines', 'bodies', 'decors', 'electricals'].map(tab => (
            <button 
              key={tab}
              onClick={() => setView(tab)}
              className={`tab ${view === tab ? 'active' : ''}`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {view === 'cars' && (
          <div>
            <div className="form">
              <input 
                type="text" 
                placeholder="Name" 
                value={newCar.name} 
                onChange={e => setNewCar({...newCar, name: e.target.value})}
              />
              <input 
                type="number" 
                placeholder="Price" 
                value={newCar.price} 
                onChange={e => setNewCar({...newCar, price: parseFloat(e.target.value)})}
              />
              <button onClick={addCar}>Add</button>
            </div>
            {cars.map(car => (
              <div key={car.id} className="item">
                {editingCarId === car.id ? (
                  <>
                    <input 
                      type="text" 
                      value={editCar.name}
                      onChange={e => setEditCar({...editCar, name: e.target.value})}
                    />
                    <input 
                      type="number" 
                      value={editCar.price}
                      onChange={e => setEditCar({...editCar, price: parseFloat(e.target.value)})}
                    />
                    <button className="btn-save" onClick={() => updateCar(car.id)}>Save</button>
                    <button className="btn-cancel" onClick={() => setEditingCarId(null)}>Cancel</button>
                  </>
                ) : (
                  <>
                    <span>{car.name}</span>
                    <span className="price">${car.price}</span>
                    <button className="btn-edit" onClick={() => startEditCar(car)}>Edit</button>
                    <button className="btn-delete" onClick={() => deleteCar(car.id)}>Delete</button>
                  </>
                )}
              </div>
            ))}
          </div>
        )}

        {view === 'engines' && (
          <div>
            <div className="form">
              <input 
                type="text" 
                placeholder="Name" 
                value={newEngine.name}
                onChange={e => setNewEngine({...newEngine, name: e.target.value})}
              />
              <input 
                type="text" 
                placeholder="Price" 
                value={newEngine.price}
                onChange={e => setNewEngine({...newEngine, price: e.target.value})}
              />
              <select 
                value={newEngine.carId}
                onChange={e => setNewEngine({...newEngine, carId: parseInt(e.target.value)})}
              >
                <option value={0}>Select Car</option>
                {cars.map(car => (
                  <option key={car.id} value={car.id}>{car.name}</option>
                ))}
              </select>
              <button onClick={addEngine}>Add</button>
            </div>
            {engines.map(engine => (
              <div key={engine.id} className="item">
                {editingEngineId === engine.id ? (
                  <>
                    <input 
                      type="text" 
                      value={editEngine.name}
                      onChange={e => setEditEngine({...editEngine, name: e.target.value})}
                    />
                    <input 
                      type="text" 
                      value={editEngine.price}
                      onChange={e => setEditEngine({...editEngine, price: e.target.value})}
                    />
                    <select 
                      value={editEngine.carId}
                      onChange={e => setEditEngine({...editEngine, carId: parseInt(e.target.value)})}
                    >
                      <option value={0}>Select Car</option>
                      {cars.map(car => (
                        <option key={car.id} value={car.id}>{car.name}</option>
                      ))}
                    </select>
                    <button className="btn-save" onClick={() => updateEngine(engine.id)}>Save</button>
                    <button className="btn-cancel" onClick={() => setEditingEngineId(null)}>Cancel</button>
                  </>
                ) : (
                  <>
                    <span>{engine.name}</span>
                    <span className="price">${engine.price}</span>
                    <span className="meta">{getCarName(engine.carId)}</span>
                    <button className="btn-edit" onClick={() => startEditEngine(engine)}>Edit</button>
                    <button className="btn-delete" onClick={() => deleteEngine(engine.id)}>Delete</button>
                  </>
                )}
              </div>
            ))}
          </div>
        )}

        {view === 'bodies' && (
          <div>
            <div className="form">
              <input 
                type="text" 
                placeholder="Name" 
                value={newBody.name}
                onChange={e => setNewBody({...newBody, name: e.target.value})}
              />
              <input 
                type="text" 
                placeholder="Price" 
                value={newBody.price}
                onChange={e => setNewBody({...newBody, price: e.target.value})}
              />
              <select 
                value={newBody.carId}
                onChange={e => setNewBody({...newBody, carId: parseInt(e.target.value)})}
              >
                <option value={0}>Select Car</option>
                {cars.map(car => (
                  <option key={car.id} value={car.id}>{car.name}</option>
                ))}
              </select>
              <button onClick={addBody}>Add</button>
            </div>
            {bodies.map(body => (
              <div key={body.id} className="item">
                {editingBodyId === body.id ? (
                  <>
                    <input 
                      type="text" 
                      value={editBody.name}
                      onChange={e => setEditBody({...editBody, name: e.target.value})}
                    />
                    <input 
                      type="text" 
                      value={editBody.price}
                      onChange={e => setEditBody({...editBody, price: e.target.value})}
                    />
                    <select 
                      value={editBody.carId}
                      onChange={e => setEditBody({...editBody, carId: parseInt(e.target.value)})}
                    >
                      <option value={0}>Select Car</option>
                      {cars.map(car => (
                        <option key={car.id} value={car.id}>{car.name}</option>
                      ))}
                    </select>
                    <button className="btn-save" onClick={() => updateBody(body.id)}>Save</button>
                    <button className="btn-cancel" onClick={() => setEditingBodyId(null)}>Cancel</button>
                  </>
                ) : (
                  <>
                    <span>{body.name}</span>
                    <span className="price">${body.price}</span>
                    <span className="meta">{getCarName(body.carId)}</span>
                    <button className="btn-edit" onClick={() => startEditBody(body)}>Edit</button>
                    <button className="btn-delete" onClick={() => deleteBody(body.id)}>Delete</button>
                  </>
                )}
              </div>
            ))}
          </div>
        )}

        {view === 'decors' && (
          <div>
            <div className="form">
              <input 
                type="text" 
                placeholder="Name" 
                value={newDecor.name}
                onChange={e => setNewDecor({...newDecor, name: e.target.value})}
              />
              <input 
                type="text" 
                placeholder="Price" 
                value={newDecor.price}
                onChange={e => setNewDecor({...newDecor, price: e.target.value})}
              />
              <button onClick={addDecor}>Add</button>
            </div>
            {decors.map(decor => (
              <div key={decor.id} className="item">
                {editingDecorId === decor.id ? (
                  <>
                    <input 
                      type="text" 
                      value={editDecor.name}
                      onChange={e => setEditDecor({...editDecor, name: e.target.value})}
                    />
                    <input 
                      type="text" 
                      value={editDecor.price}
                      onChange={e => setEditDecor({...editDecor, price: e.target.value})}
                    />
                    <button className="btn-save" onClick={() => updateDecor(decor.id)}>Save</button>
                    <button className="btn-cancel" onClick={() => setEditingDecorId(null)}>Cancel</button>
                  </>
                ) : (
                  <>
                    <span>{decor.name}</span>
                    <span className="price">${decor.price}</span>
                    <button className="btn-edit" onClick={() => startEditDecor(decor)}>Edit</button>
                    <button className="btn-delete" onClick={() => deleteDecor(decor.id)}>Delete</button>
                  </>
                )}
              </div>
            ))}
          </div>
        )}

        {view === 'electricals' && (
          <div>
            <div className="form">
              <input 
                type="text" 
                placeholder="Name" 
                value={newElectrical.name}
                onChange={e => setNewElectrical({...newElectrical, name: e.target.value})}
              />
              <input 
                type="text" 
                placeholder="Price" 
                value={newElectrical.price}
                onChange={e => setNewElectrical({...newElectrical, price: e.target.value})}
              />
              <select 
                value={newElectrical.carId}
                onChange={e => setNewElectrical({...newElectrical, carId: parseInt(e.target.value)})}
              >
                <option value={0}>Select Car</option>
                {cars.map(car => (
                  <option key={car.id} value={car.id}>{car.name}</option>
                ))}
              </select>
              <button onClick={addElectrical}>Add</button>
            </div>
            {electricals.map(electrical => (
              <div key={electrical.id} className="item">
                {editingElectricalId === electrical.id ? (
                  <>
                    <input 
                      type="text" 
                      value={editElectrical.name}
                      onChange={e => setEditElectrical({...editElectrical, name: e.target.value})}
                    />
                    <input 
                      type="text" 
                      value={editElectrical.price}
                      onChange={e => setEditElectrical({...editElectrical, price: e.target.value})}
                    />
                    <select 
                      value={editElectrical.carId}
                      onChange={e => setEditElectrical({...editElectrical, carId: parseInt(e.target.value)})}
                    >
                      <option value={0}>Select Car</option>
                      {cars.map(car => (
                        <option key={car.id} value={car.id}>{car.name}</option>
                      ))}
                    </select>
                    <button className="btn-save" onClick={() => updateElectrical(electrical.id)}>Save</button>
                    <button className="btn-cancel" onClick={() => setEditingElectricalId(null)}>Cancel</button>
                  </>
                ) : (
                  <>
                    <span>{electrical.name}</span>
                    <span className="price">${electrical.price}</span>
                    <span className="meta">{getCarName(electrical.carId)}</span>
                    <button className="btn-edit" onClick={() => startEditElectrical(electrical)}>Edit</button>
                    <button className="btn-delete" onClick={() => deleteElectrical(electrical.id)}>Delete</button>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  )
}

export default App