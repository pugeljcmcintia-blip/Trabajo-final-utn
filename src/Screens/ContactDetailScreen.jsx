import React, { useContext, useState } from 'react'
import { Link } from 'react-router'
import { ContactDetailContext } from '../Context/ContactDetailContext'
import { ContactContext } from '../Context/ContactContext'
import Sidebar from '../Components/Sidebar/Sidebar'
import {
    BackIcon,
    DoubleCheckIcon,
    MenuIcon,
    PhoneIcon,
    PlusIcon,
    SearchIcon,
    SendIcon,
    SmileIcon,
    VideoIcon,
} from '../Components/Icons'
import './ContactDetailScreen.css'

function horaDelMensaje(fecha) {
    const coincidencia = fecha.match(/\d{1,2}:\d{2}/)
    return coincidencia ? coincidencia[0] : fecha
}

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
                <main className="contact-missing">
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
        const esPropio = mensaje.autor === 'Tú'
        messagesJSX.push(
            <div key={mensaje.id} className={esPropio ? 'msg-propio' : 'msg-contacto'}>
                <small><strong>{mensaje.autor}</strong></small>
                <p>{mensaje.contenido}</p>
                <div className="msg__meta">
                    <span>{horaDelMensaje(mensaje.fecha)}</span>
                    {esPropio && (
                        <DoubleCheckIcon
                            className={
                                mensaje.estado === 'VISTO'
                                    ? 'msg__checks msg__checks--read'
                                    : 'msg__checks'
                            }
                        />
                    )}
                </div>
            </div>
        )
    }

    return (
        <div className="app-layout chat-view">
            <Sidebar />
           <main className="chat-container">
             <header className="chat-header">
                    <Link to="/" className="back-btn" aria-label="Volver">
                        <BackIcon />
                    </Link>
                    <div className="avatar-circle avatar-circle--sm">
                        {contact_selected.nombre[0]}
                    </div>
                    <div className="chat-header__info">
                        <h2>{contact_selected.nombre}</h2>
                        <span>última conexión: {contact_selected.ultima_conexion}</span>
                    </div>
                    <div className="chat-header__actions">
                        <button type="button" className="icon-button" aria-label="Videollamada">
                            <VideoIcon />
                        </button>
                        <button type="button" className="icon-button" aria-label="Llamada de voz">
                            <PhoneIcon />
                        </button>
                        <button type="button" className="icon-button" aria-label="Buscar en el chat">
                            <SearchIcon />
                        </button>
                        <button type="button" className="icon-button" aria-label="Menú">
                            <MenuIcon />
                        </button>
                    </div>
             </header>

                <section>
                    {messagesJSX}
                </section>

                <form onSubmit={handleSendMessage}>
                    <button type="button" className="icon-button" aria-label="Adjuntar">
                        <PlusIcon />
                    </button>
                    <div className="composer__field">
                        <SmileIcon className="composer__emoji" />
                        <input
                            type="text"
                            placeholder="Escribe un mensaje"
                            value={newMessageText}
                            onChange={(e) => setNewMessageText(e.target.value)}
                            aria-label="Escribe un mensaje"
                        />
                    </div>
                    <button type="submit" className="send-btn" aria-label="Enviar mensaje">
                        <SendIcon />
                    </button>
                </form>
            </main>
        </div>
    )
}
