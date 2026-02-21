import React, { useContext } from 'react'
import style from   './noteSpace.module.css'
import IndividualTopic from '../individualTopic/IndividualTopic'
import NoteInputBox from './subComponents/noteInputBox/NoteInputBox'
import IndividualNote from './subComponents/individualNote/IndividualNote'
import {useState, useRef,useEffect } from 'react'
import leftArrowImage from '../../assets/left_arrow.png'
import useIsMobile from '../../hooks/useIsMobile'
import { clickedContext } from '../../context/clickedContext/clickedContext'
import { notesContext } from '../../context/notesContext'
import { useParams,useNavigate } from 'react-router-dom';

let timestamp = Date.now();
const NoteSpace = () => {
  // const [notes,setNotes] = useState([{note:"Another productive way to use this tool to begin a daily writing routine. One way is to generate a random paragraph with the intention to try to rewrite it while still keeping the original meaning. The purpose here is to just get the writing started so that when the writer goes onto their day's writing projects, words are already flowing from their fingers.",createdAt:timestamp},{note:"Another productive way to use this tool to begin a daily writing routine. One way is to generate a random paragraph with the intention to try to rewrite it while still keeping the original meaning. The purpose here is to just get the writing started so that when the writer goes onto their day's writing projects, words are already flowing from their fingers.",createdAt:timestamp}]);
  const {clicked,setClicked} = useContext(clickedContext);
  const {data,addNewNOte} = useContext(notesContext);
  const {id} = useParams();
  const navigate = useNavigate();
   
  const isMobile = useIsMobile();
  const notesContainerRef = useRef(null);

  const existingGroup = data.notesGroupList.find((item)=>(item.groupName===id));

  function handleGoBack(e){
    e.preventDefault();
    setClicked(false);
  }


  useEffect(()=>{

    if(!existingGroup){
      navigate("/");
    }
  },[])

  useEffect(()=>{
    const container = notesContainerRef.current;
    container.scrollTop = container.scrollHeight;
  },[data])
  return (<> 
     
    <div className={style.noteSpace} style={{width:`${isMobile?"100%":"70%"}`,display:`${(!isMobile)?"block":(clicked)?"block":"none"}`}}>
        <div style={{backgroundColor:"#001f8b"}} className ={style.title_container}>
          {isMobile&&<img onClick={handleGoBack} src={leftArrowImage} alt = "goback_arrow" className={style.left_arrow_image}/>}
          {existingGroup&&<IndividualTopic color={existingGroup.color} title={id} clicked = {false} cursor={"default"} titleColor="#ffffff"/>}
        </div>
        <div ref={notesContainerRef} className={style.notes_container}>
          {data?.[id]?.map((note)=>(
            <IndividualNote key={note.timestamp} note={note}></IndividualNote>
          ))}
        </div>
        <div className={style.notes_input_box}>
          <NoteInputBox id={id} addNewNOte={addNewNOte}/>
        </div>
    </div>
  </>
  )
}

export default NoteSpace
