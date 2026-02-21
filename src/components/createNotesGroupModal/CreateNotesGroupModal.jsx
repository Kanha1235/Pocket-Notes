import React from 'react'
import style from './createNotesGroupModal.module.css'
import { useState, useContext } from 'react';
import ColorBox from './colorBox/ColorBox';
import { validateForm } from '../../validations/validateForm';
import { notesContext } from '../../context/notesContext';
import { clickedContext } from '../../context/clickedContext/clickedContext';
import { useNavigate } from 'react-router-dom';

const colors = ["#B38BFA","#FF79F2","#43E6FC","#F19576","#0047FF","#6691FF"]

const CreateNotesGroupModal = ({setShowModal,setSelectedNote}) => {
    const [newGroup,setNewGroup] = useState({
      groupName:"",
      color:""
    })
    const [errors,setErrors] = useState({});
    const {addNotesGroup,data:{notesGroupList}} = useContext(notesContext);
    const {setClicked} = useContext(clickedContext);
    const navigate = useNavigate();
    function setColor(color){
      setNewGroup({...newGroup,color:color})
    }
    function setGroupName(groupName){
      setNewGroup({...newGroup,groupName:groupName})
    }

    function handleExternalClick(e){
      setShowModal(false);
    }
    function handleUnnecessoryInternalClick(e){
        e.stopPropagation();
    }
    async function handleCreate(e){
      e.preventDefault();
      e.stopPropagation();
      const isValid = await validateForm(newGroup,setErrors);
      if(!isValid) return ;
      if(notesGroupList.findIndex((item)=>(item.groupName===newGroup.groupName))!==-1){
         setErrors({...errors,groupName:"This group already exists"});
         return ;
      }
      addNotesGroup(newGroup)
      setShowModal(false);
      setSelectedNote(newGroup.groupName);
      setClicked(true);
      navigate(`/${newGroup.groupName}`);
    }
  return (
    <div className={style.modal} onClick={handleExternalClick}>
      <form className={style.prompt_box} onClick ={handleUnnecessoryInternalClick}>
        <h2 className={style.heading}>Create New group</h2>
        <div className={style.group_name_row}>
          <label htmlFor="groupName" className={style.group_name_label}>Group Name</label>
          <input className={style.group_name_input} type="text" id="groupName" value={newGroup.groupName} onChange={(e)=>(setGroupName(e.target.value))} placeholder='Enter group name' />
        </div>
        {errors&&errors.groupName&&<span className={style.error_message}>{errors.groupName}</span>}
        <div className={style.choose_color_row}>
          <h2 className={style.choose_color_label}>Choose colour</h2>
          <div className={style.color_options_box}>
            {
              colors.map((colour)=>(
                <ColorBox setColor={setColor} key = {colour} colour={colour} selected = {newGroup.color===colour} />
              ))
            }
          </div>
        </div>
        {errors&&errors.color&&<span className={style.error_message}>{errors.color}</span>}
        <div className={style.create_button_container}>
          <button onClick={handleCreate} className={style.create_button}>Create</button>
        </div>
      </form>
    </div>
  )
}

export default CreateNotesGroupModal
