import React from 'react'

const Data = (props) => {
  const {title, image1, image2, image3, image4, image5, image6}= props.gentsStyle
  return (
    <div className='datasection'>
      <h2>GentsStyle</h2>
<div className='menimages'> 
  <img src={image1} alt={title} />
  <img src={image2} alt={title} />
  <img src={image3} alt={title} />
  <img src={image4} alt={title} />
  <img src={image5} alt={title} />
  <img src={image6} alt={title} />
</div>    
    </div>
  )
}

export default Data
