import { useState } from 'react'
import './App.css'
import dog1 from "./assets/dog1.jpg";
import dog2 from "./assets/dog2.jpg";


function App() {
  const [clicks,setClicks]=useState(0);

   const handleClick =()=>{
    setClicks(clicks +1);
  }
  

  return (
    <div>
      <p className='welcome'>Welcome to our Shop to Buy our Pets😍</p>
      <img src={dog1} alt="dog 1" onClick={handleClick} className='dog1' />
     <img src={dog2} alt="dog 2" onClick={handleClick}  className='dog2'/>
      <p className='welcome'>you Clicked {clicks} Times!😊</p>
      <button onClick={()=>setClicks(0)} className='reset'>Reset</button>
    </div>
  )
}

export default App
