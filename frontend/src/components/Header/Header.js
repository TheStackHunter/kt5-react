import { Link } from "react-router-dom";
import "./header.css";

function Header() {
  return (
    <header className="site-header">
      <nav className="site-header_nav">
        <Link to="/">Главная</Link>
        <Link to="/products">Прокат фотоаппаратов</Link>
        <Link to="/categories">Категории</Link>
        <Link to="/login">Вход</Link>
        <Link to="/register">Регистрация</Link>
        <Link to="/addproduct">Добавить фотоаппарат</Link>
      </nav>
    </header>
  );
}

export default Header;