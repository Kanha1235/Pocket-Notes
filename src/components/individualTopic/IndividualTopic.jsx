import React, { useContext } from 'react'
import style from './individualTopic.module.css'
import {getAbbreviation} from '../../utilities/getAbbreviation'
import { clickedContext } from '../../context/clickedContext/clickedContext'
import { useNavigate } from 'react-router-dom'

const IndividualTopic = ({color,title,selected,cursor,titleColor,setSelectedNote}) => {
    const {setClicked} =useContext(clickedContext);
    const abbreviation = getAbbreviation(title)
    const navigate = useNavigate();
    function handleClick(e){
      // console.log("I clicked on notes option")
      if(!setSelectedNote){
        return;
      }
      setSelectedNote(title);
      setClicked(true);
      navigate(`/${title}`);
    } 
  return (
    <div className={style.topic_container} style={{backgroundColor:`${selected?"#dcdcdc":"transparent"}`,cursor:cursor}} onClick={handleClick} >
        <div className={style.abbreviation_circle} style={{backgroundColor:color}}>{abbreviation}</div>
        <h2 className={style.title} style={{color:titleColor}}>{title}</h2>
    </div>
  )
}

export default IndividualTopic
