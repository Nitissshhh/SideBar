import { NavLink } from "react-router-dom"; // 👈 import NavLink
import { useContext } from "react";
import { SidebarContext } from "./sidebar"; // make sure path is correct
import "./Sidebar.css"; 

export default function SidebarItem({ icon, text, to, alert }) {
  const { expanded } = useContext(SidebarContext);

  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `sidebar-item ${isActive ? "active" : ""}`
      }
    >
      {icon}
      <span className={`item-text ${expanded ? "expanded" : "collapsed"}`}>
        {text}
      </span>

      {alert && (
        <div className={`alert-dot ${expanded ? "expanded" : "collapsed"}`}></div>
      )}

      {!expanded && (
        <div className="tooltip">
          {text}
        </div>
      )}
    </NavLink>
  );
}
