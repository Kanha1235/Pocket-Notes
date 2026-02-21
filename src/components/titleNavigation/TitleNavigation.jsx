import React, { useState,useContext } from "react";
import style from "./titleNavigation.module.css";
import IndividualTopic from "../individualTopic/IndividualTopic";
import { createPortal } from 'react-dom';
import CreateNotesGroupModal from '../createNotesGroupModal/CreateNotesGroupModal.jsx'
import { notesContext } from "../../context/notesContext.js";
import useIsMobile from "../../hooks/useIsMobile.js";
import { clickedContext } from "../../context/clickedContext/clickedContext.js";


const TitleNavigation = () => {
    const isMobile = useIsMobile();
    const {clicked,setClicked} = useContext(clickedContext);
    const [showModal,setShowModal] = useState(false);
    const [selectedNote,setSelectedNote] = useState("");
    const {data} = useContext(notesContext);
    const {notesGroupList}= data;''
    let reversedGroupList =[...notesGroupList];


    console.log(data);
    console.log(notesGroupList);
    function handleCreateNotesGroup(e){
        setShowModal(true);
    }
  return (
    <div className={style.navigation_sidebar} style={{width:`${isMobile?"100%":"30%"}`,display:`${(isMobile&&clicked)?"none":"block"}`}}>
        <div className={style.heading_container}>
            <h1 className={style.heading}>
                Pocket Notes
            </h1>
        </div>
        <div className={style.notes_topic_list}>
            {reversedGroupList&&
                reversedGroupList.reverse().map((notesGroup)=>{
                    return (
                        <IndividualTopic key={notesGroup.groupName} color={notesGroup.color} title={notesGroup.groupName} selected = {selectedNote===notesGroup.groupName} cursor={"pointer"} titleColor="#000000" setSelectedNote={setSelectedNote}/>
                    )
                })
            }
        </div>
        <div className={style.create_icon} onClick={handleCreateNotesGroup}>
            <div className={style.cross_line_1}></div>
            <div className={style.cross_line_2}></div>
        </div>
        {showModal&&createPortal(
            <CreateNotesGroupModal setShowModal={setShowModal} setSelectedNote={setSelectedNote}/>,
            document.body

        )}
    </div>
  );
};

export default TitleNavigation;
