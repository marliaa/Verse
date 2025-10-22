import React from 'react'

export default function TodoList({todo,ontoggle}) {
  return (
    <div> 
        <ul>
            {todo.map(todo => (
                <li>
                    <input type= "checkbox"checked={todo.done} onChange={() =>ontoggle(todo.id)} />
                    <span>
                      todo.text
                    </span>
                </li>

            ))}
        </ul>
    </div>
  )
}
