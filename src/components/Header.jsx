import { NavLink } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

function Header() {
    const { theme, toggleTheme } = useTheme();

    const linkClass = `header-link theme-${theme}`;

    return (
        <header className={`header theme-${theme}`}>
            <h1 className="header-title">SOCIAL NETWORK</h1>
            <p className="header-subtitle">for communicate</p>
            <nav className="header-nav">
                <NavLink className={linkClass} to="/" end>
                    Главная
                </NavLink>
                <NavLink className={linkClass} to="/profile">
                    Профиль
                </NavLink>
                <NavLink className={linkClass} to="/settings">
                    Настройки
                </NavLink>
                <NavLink className={linkClass} to="/about">
                    О Проекте
                </NavLink>
                <NavLink className={linkClass} to="/weather">
                    Погода
                </NavLink>
                <NavLink className={linkClass} to="/currency">
                    Курс валют
                </NavLink>
                <NavLink className={linkClass} to="/fun">
                    Развлечения
                </NavLink>
                <button className="theme-toggle" onClick={toggleTheme}>
                    {theme === "light" ? "DARK" : "LIGHT"}
                </button>
            </nav>
        </header>
    );
}

export default Header;