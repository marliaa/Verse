import React from 'react'
import { Link } from 'react-router-dom'
import Bouton from './bouton'
export default function Header() {
  return (
     <div>
     <h1>Page Cours</h1>
     <header>
        <Link to='/'>Acceuil</Link>
        <Link to='/cours'>Cours</Link>
        <Link to='/quiz'>Quiz</Link>
        <Link to='/ia'>Ia</Link>
        <Link to='/profil'>Profil</Link>

        <Bouton/>
     </header>
    </div>
  )
}
