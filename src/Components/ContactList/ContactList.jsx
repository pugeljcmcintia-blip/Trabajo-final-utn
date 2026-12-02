import React, { useContext } from 'react'
import { ContactContext } from '../../Context/ContactContext'
import { Link, useSearchParams } from 'react-router'
import { SearchIcon } from '../Icons'
import './ContactList.css'

export default function ContactList() {

    /* 
    Cuando consumimos el contexto mediante useContext(Context)
    la funcion nos retornara el "value" prop del <Context.Provider></.Provider>

    En este caso result es igual a providerValues en ContactContext
    */
    //Consumimos el estado global de ContactContext
    const result = useContext(ContactContext)

    //Utilizamos especificamente la lista de contactos
    const contacts = result.contacts


    const [searchParams, setSearchParams] = useSearchParams()
    const search = searchParams.get('search') || ''

    function handleSearchChange(evento) {
        const valor = evento.target.value
        if (valor) {
            setSearchParams({ search: valor })
        } else {
            setSearchParams({})
        }
    }

    // En WhatsApp el chat de hoy muestra solo la hora ("Hoy 17:30" -> "17:30")
    function horaCorta(texto) {
        return texto.replace(/^Hoy\s+/i, '')
    }


    //Si la lista de contactos esta vacia dar x mensaje
    if(contacts.length === 0){
        return <span className="contact-list__empty">No hay contactos agregados</span>
    }

    //SINO
    //Generamos una lista de contactos JSX (tarjetas)
    const contactListJSX = []

    //Por cada contacto vamos llenando la lista de tarjetas 
    for(const contact of contacts){

          if (!contact.nombre.toLowerCase().includes(search.toLowerCase())) {
            continue
        }
        
        let ultimo_mensaje = contact.mensajes[contact.mensajes.length - 1].contenido
        contactListJSX.push(
            //Usamos el id del contacto como clave unica de cada tarjeta (React pide esto)
            <Link key={contact.id} to={'/contact/' + contact.id} className="contact-card">
                <div className="avatar-circle contact-card__avatar">{contact.nombre[0]}</div>
                <h2 className="contact-card__name">{contact.nombre}</h2>
                <p className="contact-card__preview">{ultimo_mensaje}</p>
                <div className="contact-card__time">{horaCorta(contact.ultima_conexion)}</div>
            </Link>
        )
    }
    //Renderizamos
    return (
        <div className="contact-list">
            <div className="contact-list__search">
                <SearchIcon className="contact-list__search-icon" />
                <input className="search-input"
                    type="text"
                    placeholder="Buscar un chat o iniciar uno nuevo"
                    value={search}
                    onChange={handleSearchChange}
                    aria-label="Buscar un chat"
                />
            </div>
            <div className="contact-list__items">
                {contactListJSX.length > 0 ? contactListJSX : <p className="contact-list__empty">No se encontraron contactos</p>}
            </div>
        </div>
    )
}
