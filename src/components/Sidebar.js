import React from 'react';
import './Sidebar.scss';

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <ul className="sidebar-menu">
        <li>Product Backlog</li>
        <li>Active Sprints</li>
        <li>Reports</li>
        <li>Issues</li>
      </ul>
    </aside>
  );
};

export default Sidebar;
