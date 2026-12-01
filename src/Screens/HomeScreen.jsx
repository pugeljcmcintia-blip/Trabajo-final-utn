import Navbar from "../Components/Navbar/Navbar";
import Sidebar from "../Components/Sidebar/Sidebar";
import './HomeScreen.css'

export default function HomeScreen() {
    return (
       <div className="app-layout home-view">
    <Sidebar />
    <main className="empty-chat">
        <h2>Whatsapp Web</h2>
        <p>No se ha seleccionado ningún contacto</p>
    </main>
</div>

    )
}


