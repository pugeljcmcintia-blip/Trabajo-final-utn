import React from 'react'
import ContactList from '../ContactList/ContactList'
import { ChatPlusIcon, MenuIcon, WhatsAppLogo } from '../Icons'
import './Sidebar.css'

export default function Sidebar() {
  return (
    <aside className="sidebar">
        <header className="sidebar__header">
            <h1 className="sidebar__brand">
                <WhatsAppLogo className="sidebar__logo" />
                <span>WhatsApp</span>
            </h1>
            <div className="sidebar__actions">
                <button type="button" className="icon-button" aria-label="Nuevo chat">
                    <ChatPlusIcon />
                </button>
                <button type="button" className="icon-button" aria-label="Menú">
                    <MenuIcon />
                </button>
            </div>
        </header>
        <ContactList/>
    </aside>
  )
}
