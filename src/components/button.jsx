import React from 'react'
import { useState } from 'react';
export default function Button(props) {
    const [count, setCount] = useState(0);
    return (
        <div>
            <p>{props.label} : {count}</p>
            <button onClick={() => setCount(count + 1)}>Ajouter</button>
            <button onClick={() => setCount(count - 1)}>Diminuer</button>

        </div>
    )
}
