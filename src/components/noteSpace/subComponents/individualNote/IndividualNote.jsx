import React from 'react'
import { formatTimestamp } from '../../../../utilities/formatTimeStamp';
import style from "./individualNote.module.css"
const IndividualNote = ({note}) => {
    const noteText = note.note;
    const createdAt = formatTimestamp(note.createdAt);

  return (
    <div className={style.note_container}>
        <p className={style.note_text}>{noteText}</p>
        <div className={style.createdAt_box}>
            <p className={style.createdAt_date}>{createdAt.date}</p>
            <div className={style.ellipse}></div>
            <p className={style.createdAt_time}>{createdAt.time}</p>
        </div>
    </div>
  )
}

export default IndividualNote
