import NavItem from "../molecules/NavItem";
import Button from "../atoms/Button";

export default function Sidebar({ isOpen }) {
return (
    <aside className={`sidebar ${isOpen ? "open" : ""}`}>
    <div>
        <h2 className="logo">LOGIMAT</h2>

        <ul>
        <NavItem label="Materiales" active />
        <NavItem label="Áreas" />
        <NavItem label="Fichas" />
        <NavItem label="Usuarios" />
        <NavItem label="Reportes" />
        <NavItem label="Notificaciones" />
        </ul>
    </div>

    <Button className="logout">Cerrar sesión</Button>
    </aside>
);
}