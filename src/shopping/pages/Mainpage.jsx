import React, {useState} from 'react'
import Header from '../collect/Header'
import Brand from '../collect/Brand'
import Data from '../collect/Data'
import Womendata from '../collect/Womendata'
import Footer from '../collect/Footer'
import {Gents,Ladies} from '../data'

const Mainpage = () => {
  const [gentsStyle, setGentsStyle]=useState(Gents)
  const [ladiesFasion, setLadiesFasion]= useState(Ladies)
  console.log(Gents)
  return (
    <div>
      <Header />
      <Brand />
      <Data gentsStyle = {gentsStyle}/> 
      <Womendata ladiesFasion = {ladiesFasion}/>
      <Footer />
    </div>
  )
}

export default Mainpage

