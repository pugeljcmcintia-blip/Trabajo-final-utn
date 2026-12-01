import { createContext, useState } from "react"
import { initialContactState } from "../data/contactData"

//Creamos el contexto
export const ContactContext = createContext()

//Creamos el componente proveedor de contexto
export function ContactContextProvider(props) {
    console.log("Contexto de contactos general activado")
    const [contacts, setContacts] = useState(initialContactState)

    function getContactById(contact_id) {
        for (const contact of contacts) {
            if (Number(contact.id) === Number(contact_id)) {
                return contact
            }
        }
        return null
    }

       function addNewMessage(contact_id, text) {
        const ahora = new Date()
        const horaActual = ahora.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

        //  contacto al que le escribimos y le armamos su versión actualizada
        let contactoActualizado = null

        for (const contact of contacts) {
            if (Number(contact.id) === Number(contact_id)) {
                const newMessage = {
                    id: contact.mensajes.length + 1,
                    autor: 'Tú',
                    contenido: text,
                    estado: 'ENVIADO',
                    fecha: horaActual
                }
                contactoActualizado = {
                    ...contact,
                    ultima_conexion: `Hoy ${horaActual}`,
                    mensajes: [...contact.mensajes, newMessage]
                }
            }
        }

        // Filtramos los contactos menos el actualizado
        const otrosContactos = contacts.filter(
            (contact) => Number(contact.id) !== Number(contact_id)
        )

        // Armamos la lista nueva poniendo el actualizado primero y el resto después
        if (contactoActualizado) {
            setContacts([contactoActualizado, ...otrosContactos])
        }
    }


    //Este providerValues es el objeto que retorna mi contexto cuando se lo quiera consumir
    const providerValues = {
        contacts: contacts,
        getContactById: getContactById,
        addNewMessage: addNewMessage
    }

    return (
        <ContactContext.Provider value={providerValues}>
            {props.children}
        </ContactContext.Provider>

)
}
