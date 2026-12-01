import React from 'react'
import { Link } from 'react-router'

export default function NotFoundScreen() {
  return (
    <div className="not-found">
        <h1>Página no encontrada (404)</h1>
        <Link to={'/'}>Ir a la pantalla principal</Link>
    </div>
  )
}
