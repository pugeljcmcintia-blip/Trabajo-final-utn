import React, { useContext, useState } from 'react'
import { Link } from 'react-router'
import { ContactDetailContext } from '../Context/ContactDetailContext'
import { ContactContext } from '../Context/ContactContext'
import Sidebar from '../Components/Sidebar/Sidebar'
import './ContactDetailScreen.css'

export default function ContactDetailScreen() {
    const contactDetailContextValues = useContext(ContactDetailContext)
    const contact_selected = contactDetailContextValues.contact_selected

    const contactContextValues = useContext(ContactContext)
    const addNewMessage = contactContextValues.addNewMessage

    const [newMessageText, setNewMessageText] = useState('')

    if (!contact_selected) {
        return (
            <div className="app-layout">
                <Sidebar />
                <main>
                    <p>Contacto no encontrado</p>
                    <Link to="/">Volver al inicio</Link>
                </main>
            </div>
        )
    }

    function handleSendMessage(evento) {
        evento.preventDefault()
        if (newMessageText.trim() === '') return

        addNewMessage(contact_selected.id, newMessageText)
        setNewMessageText('')
    }

    const messagesJSX = []
    for (const mensaje of contact_selected.mensajes) {
        messagesJSX.push(
            <div key={mensaje.id} className={mensaje.autor === 'Tú' ? 'msg-propio' : 'msg-contacto'}>
                <small><strong>{mensaje.autor}</strong></small>
                <p>{mensaje.contenido}</p>
                <span>{mensaje.fecha} - {mensaje.estado}</span>
            </div>
        )
    }

    return (
        <div className="app-layout chat-view">
            <Sidebar />
           <main className="chat-container">
             <header className="chat-header">
                    <Link to="/" className="back-btn">← Volver</Link>
                 <div>
                   <h2>{contact_selected.nombre}</h2>
                   <span>Última conexión: {contact_selected.ultima_conexion}</span>
                 </div>
             </header>

                <section>
                    {messagesJSX}
                </section>

                <form onSubmit={handleSendMessage}>
                    <input
                        type="text"
                        placeholder="Escribe un mensaje..."
                        value={newMessageText}
                        onChange={(e) => setNewMessageText(e.target.value)}
                        aria-label="Escribe un mensaje"
                    />
                    <button type="submit">Enviar</button>
                </form>
            </main>
        </div>
    )
}
