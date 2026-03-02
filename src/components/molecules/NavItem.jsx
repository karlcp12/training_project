export default function NavItem({ label, active }) {
return (
    <li className={`nav-item ${active ? "active" : ""}`}>
    {label}
    </li>
);
}