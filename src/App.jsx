import { useState } from 'react'
import './index.css'
import Background from './Components/Background/Background/Background';
import Navbar from './Components/Background/Navbar/Navbar';
import Hero from './Components/Background/Hero/Hero';

function App() {
  let heroData = [
    {text1:'DIve into',text2:'what you love'},
    {text1:'Indulge',text2:'your passion'},
    {text1:'Give in to',text2:'your passion'}
  ]
  const [heroCount, setHeroCount] = useState(0);
  const [playStatus,setPlayStatus] = useState(false);

  return (
    <div className='app'>
      <Background 
      playStatus={playStatus} 
      heroCount={heroCount}
      />
       <Navbar />
       <Hero 
      setPlayStatus = {setPlayStatus}
      heroData = {heroData[heroCount]}
      heroCount = {heroCount}
      setHeroCount = {setHeroCount}
      playStatus = {playStatus}
      />
     
      
    </div>
  )
}

export default App
