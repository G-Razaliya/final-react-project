import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Header.scss';

function Header() {
  return (
    <nav className="header">
      <div className="header-logo">
        <h1>TODO App</h1>
      </div>
      <div className="header-nav">
        <Link to="/" className="nav-link">
          Главная
        </Link>
        <Link to="/active-sprint" className="nav-link">
          Активный спринт
        </Link>
        <Link to="/admin" className="nav-link">
          Панель администратора
        </Link>
      </div>
    </nav>
  );
}

export default Header;