import React,{ useState} from 'react'
import { notesContext } from './notesContext'

const NotesContextProvider = ({children}) => {
    const [data,setData] = useState(() => {
        const stored = localStorage.getItem("notes");
        return stored ? JSON.parse(stored) : {
            notesGroupList:[],
        };
    })
    function addNotesGroup(newGroup){
        setData((state)=>{
            const newState = {...state}
            if(!newState.notesGroupList){
                newState.notesGroupList=[];
            }
            newState.notesGroupList.push(newGroup)
            newState[newGroup.groupName] = [];
            localStorage.setItem("notes",JSON.stringify(newState));
            return newState;
        })
    }
    function addNewNOte(group,newNote){
        setData((state)=>{
            const newState = {...state}
            newState[group].push(newNote)
            localStorage.setItem("notes",JSON.stringify(newState));
            return newState;
        })
    }
  return (
     <notesContext.Provider value={{
            data,
            addNotesGroup,
            addNewNOte
        }
     }>
        {children}
     </notesContext.Provider>
  )
}

export default NotesContextProvider
