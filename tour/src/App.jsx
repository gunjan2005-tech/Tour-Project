import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import data from './data.jsx'
import Tours from "./components/Tours";

function App() {
  const [tours,setTours] = useState(data);
  function removeTour(id){
    const newTour = tours.filter(tour => tour.id !== id);
    setTours(newTour);
  }
  if(tours.length == 0){
    return (
      <div className='refresh'>
        <h2>No Tours left</h2>
        <button onClick={() => setTours(data)} className='btn-white'>
          Refresh
        </button>
      </div>
    )
  }
  return (
    
    <div>
      
      { <Tours tours={tours} removeTour={removeTour} />}
    </div>
  );
}

export default App
