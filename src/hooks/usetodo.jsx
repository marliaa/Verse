import React from 'react'
import React, { useState } from 'react'

export default function Usetodo() {
    const [todo,setTodo]= useState;

    const addtodo= (test) => {
        setTodo([...todo,{
            id:Date.now(),
            text,
            done:false
    
         }]);
      const toggleTodo = (id) =>{
        setTodo(todo.map(todo =>
            todo.id===id? {...todo,done:!todo.done}:todo

        ));
      }
    
    }
  return {
   addtodo,
   toggleTodo,
   todo:filtertodo,
 };
 
}
