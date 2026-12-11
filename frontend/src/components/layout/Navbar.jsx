import { useState, useEffect, useRef } from "react";
import styles from "./Navbar.module.css";
import { Link, useNavigate } from "react-router-dom";

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="5.5" />
      <path d="M16 16l5 5" />
    </svg>
  );
}

function Navbar({
  user,
  authLoading = false,
  onOpenLogin,
  onOpenRegister,
  onLogout,
}) {
  const [open, setOpen] = useState(false);
  const [category, setCategory] = useState("Todo");
  const [search, setSearch] = useState("");

  //para navegar a otras paginas desde funciones
  const navigate = useNavigate();

  const wrapperRef = useRef(null);

  const handleToggle = () => {
    setOpen(!open);
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  //proceso la busqueda y navego a la pagina de resultados
  const handleSearch = (e) => {
    e.preventDefault();

    //evito realizar busqueda vacia
    const searchTerm = search.trim();

    if(!searchTerm) return;

    //preparo los parametros para la busqueda
    const params = new URLSearchParams({
      search: searchTerm,
      category: category.toLowerCase(),
    });

    //navego a la pagina de resultados
    navigate(`/busqueda?${params.toString()}`);
  };

  return (
    <header className="navbar">
      <div className="navbar__left">
        <Link to="/" className="navbar__logoLink" aria-label="Ir al inicio">
          <h1 className="navbar__logo">Animanga</h1>
        </Link>
      </div>

      <div className="navbar__center">
        <form className={styles.search} onSubmit={handleSearch}>
          <select
            className={styles.category}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>Todo</option>
            <option>Anime</option>
            <option>Manga</option>
            {/*<option>Characters</option>*/}
          </select>

          <input
            type="text"
            placeholder="Buscar..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={styles.input}
          />

          <button
            type="submit"
            className={styles.searchButton}
            aria-label="Buscar"
          >
            <SearchIcon />
          </button>
        </form>
      </div>

      <div className="navbar__right">
        {authLoading ? null : !user ? (
          <div className={`${styles.authActions} gap-sm`}>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={onOpenLogin}
            >
              Login
            </button>

            <button
              type="button"
              className="btn btn-primary"
              onClick={onOpenRegister}
            >
              Registro
            </button>
          </div>
        ) : (
          <div className={styles.userWrapper} ref={wrapperRef}>
            <button
              className={styles.userMenu}
              onClick={handleToggle}
              aria-expanded={open}
            >
              <span>{user.name}</span>
            </button>

            {open && (
              <div className={styles.dropdown}>
                <Link to="/profile" className="btn btn-ghost">
                  Perfil
                </Link>
                <button type="button" onClick={onLogout}>
                  Cerrar sesión
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}

export default Navbar;
