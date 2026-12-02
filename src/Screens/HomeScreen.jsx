import Sidebar from "../Components/Sidebar/Sidebar";
import { LockIcon, WhatsAppLogo } from "../Components/Icons";
import './HomeScreen.css'

export default function HomeScreen() {
    return (
       <div className="app-layout home-view">
    <Sidebar />
    <main className="empty-chat">
        <div className="empty-chat__logo">
            <WhatsAppLogo />
        </div>
        <h2>WhatsApp Web</h2>
        <p>Envía y recibe mensajes sin necesidad de mantener tu teléfono conectado.</p>
        <footer className="empty-chat__footer">
            <LockIcon />
            <span>Cifrado de extremo a extremo</span>
        </footer>
    </main>
</div>

    )
}
