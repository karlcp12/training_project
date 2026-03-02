import IconButton from "../atoms/IconButton";
import Avatar from "../atoms/Avatar";

export default function Navbar({ toggleSidebar }) {
return (
    <header className="navbar">
    <IconButton onClick={toggleSidebar} />
    <div className="nav-right">
        <span>Administrador</span>
        <Avatar />
    </div>
    </header>
);
}