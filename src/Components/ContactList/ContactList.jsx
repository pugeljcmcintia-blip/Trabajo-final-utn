import React, { useContext } from 'react'
import { ContactContext } from '../../Context/ContactContext'
import { Link, useSearchParams } from 'react-router'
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


    //Si la lista de contactos esta vacia dar x mensaje
    if(contacts.length === 0){
        return <span>No hay contactos agregados</span>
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
                <div className="avatar-circle">{contact.nombre[0]}</div>
                <h2>{contact.nombre}</h2>
                <p>{ultimo_mensaje}</p>
                <div>{contact.ultima_conexion}</div>
            </Link>
        )
    }
    //Renderizamos
    return (
        <div>
            <input className="search-input"
                type="text"
                placeholder="Buscar contacto..."
                value={search}
                onChange={handleSearchChange}
                aria-label="Buscar contacto"
            />
            {contactListJSX.length > 0 ? contactListJSX : <p>No se encontraron contactos</p>}
        </div>
    )
}
