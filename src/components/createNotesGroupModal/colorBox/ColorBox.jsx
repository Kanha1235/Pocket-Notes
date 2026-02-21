import React from 'react'
import style from './colorBox.module.css'

const ColorBox = ({colour,setColor,selected}) => {
    function handleClick(){
        setColor(colour)
    }
  return (
    <div style={{border:`${selected?"green":colour} 5px solid`, backgroundColor:colour }} onClick={handleClick}
        className={style.color_box}
    >
      
    </div>
  )
}

export default ColorBox
