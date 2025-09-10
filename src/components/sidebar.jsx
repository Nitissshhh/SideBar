import { ChevronFirst, ChevronLast, MoreVertical } from "lucide-react";
import logo from "../assets/logo.png";
import profile from "../assets/profile.png";
import { createContext, useContext, useState } from "react";
import "./Sidebar.css"; // Import the CSS file

export const SidebarContext = createContext();

export default function Sidebar({ children }) {
  const [expanded, setExpanded] = useState(true);

  function toggleSidebar() {
    setExpanded((curr) => !curr);
  }

  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        {/* upper part */}
        <div className="sidebar-header">
          <img
            src={logo}
            className={`sidebar-logo ${expanded ? "expanded" : "collapsed"}`}
          />
          <button onClick={toggleSidebar} className="toggle-btn">
            {expanded ? <ChevronFirst /> : <ChevronLast />}
          </button>
        </div>

        {/* middle part sidebar items */}
        <SidebarContext.Provider value={{ expanded }}>
          <ul className="sidebar-items">{children}</ul>
        </SidebarContext.Provider>

        {/* last part */}
        <div className="sidebar-footer">
          <img src={profile} className="profile-img" />
          <div className={`profile-info ${expanded ? "expanded" : "collapsed"}`}>
            <div>
              <h4 className="profile-name">NitishBaral</h4>
              <span className="profile-email">nitishhh02@gmail.com</span>
            </div>
            <MoreVertical size={20} />
          </div>
        </div>
      </nav>
    </aside>
  );
}

