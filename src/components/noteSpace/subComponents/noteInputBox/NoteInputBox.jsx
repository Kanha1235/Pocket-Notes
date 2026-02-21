import React, { useState, useRef, useEffect } from "react";
import style from "./noteInputBox.module.css";
import enabledArrow from "../../../../assets/send_arrow_enabled.png";
import disabledArrow from "../../../../assets/send_arrow_disabled.png";

const NoteInputBox = ({ id, addNewNOte }) => {
  const [newNote, setNewNote] = useState("");
  const [enabled, setEnabled] = useState(false);
  const textareaRef = useRef();

  function handleChange(e) {
    setNewNote(e.target.value);
    if (e.target.value.trim() === "") {
      setEnabled(false);
    } else {
      setEnabled(true);
    }
  }

  function submitNote() {
    if (!enabled) {
      return;
    } else {
      const timestamp = Date.now();
      addNewNOte(id, { note: newNote, createdAt: timestamp });
      setNewNote("");
      setEnabled(false);
      // textareaRef.current.focus();
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    submitNote();
  }
  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submitNote();
    }
  }

  useEffect(() => {
    textareaRef.current.focus();
  }, [newNote]);
  return (
    <>
      <form className={style.textarea_container} onSubmit={handleSubmit}>
        <textarea
          ref={textareaRef}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          name="note"
          id="note"
          className={style.textarea}
          placeholder="Enter yout text here............"
          autoFocus
          value={newNote}
        ></textarea>
        <button className={style.send_button}>
          <img
            className={style.send_button_img}
            src={enabled ? enabledArrow : disabledArrow}
            alt=""
          />
        </button>
      </form>
    </>
  );
};

export default NoteInputBox;
