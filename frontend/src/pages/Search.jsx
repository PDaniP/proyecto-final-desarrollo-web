import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import MiniCard from "../components/layout/MiniCard";
import { getAnimePage } from "../services/anime.api";
import { getMangaPage } from "../services/manga.api";
import styles from "./Search.module.css";

function Search() {
  //obtengo los parametros de busqueda
  const [searchParams] = useSearchParams();

  const search = searchParams.get("search") || "";
  const category = searchParams.get("category") || "todo";

  //aca guardo los resultados y controlo la busqueda
  const [animes, setAnimes] = useState([]);
  const [mangas, setMangas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  //pagina actual
  const [paginaAnime, setPaginaAnime] = useState(1);
  const [paginaManga, setPaginaManga] = useState(1);

  //indica si hay mas paginas disponibles
  const [hayMasAnime, setHayMasAnime] = useState(false);
  const [hayMasManga, setHayMasManga] = useState(false);

  useEffect(() => {
    //para ignorar respuestas sde busquedas anteriores
    let cancelado = false;

    //no busco si no hay un termino de busqueda
    if (!search.trim()) {
      setAnimes([]);
      setMangas([]);
      return;
    }

    const buscarContenido = async () => {
      setLoading(true);
      setError("");

      try {
        //busco en la categoria elegida
        if (category === "anime") {
          const resultado = await getAnimePage({
            search,
            page: paginaAnime,
            perPage: 25,
          });

          if (cancelado) return;

          setAnimes(resultado.items);
          setMangas([]);
          setHayMasAnime(resultado.hasNextPage);
          setHayMasManga(false);
        } else if (category === "manga") {
          const resultado = await getMangaPage({
            search,
            page: paginaManga,
            perPage: 25,
          });

          if (cancelado) return;

          setMangas(resultado.items);
          setAnimes([]);
          setHayMasManga(resultado.hasNextPage);
          setHayMasAnime(false);
        } else {
          const [resultadoAnime, resultadoManga] = await Promise.all([
            getAnimePage({ search, page: paginaAnime, perPage: 25 }),
            getMangaPage({ search, page: paginaManga, perPage: 25 }),
          ]);

          if (cancelado) return;

          setAnimes(resultadoAnime.items);
          setMangas(resultadoManga.items);
          setHayMasAnime(resultadoAnime.hasNextPage);
          setHayMasManga(resultadoManga.hasNextPage);
        }
      } catch (error) {
        if (!cancelado) {
          console.error("Error al buscar la serie:", error);
          setError("Ocurrio un error la realizar la busqueda.");
        }
      } finally {
        if (!cancelado) {
          setLoading(false);
        }
      }
    };
    buscarContenido();

    return () => {
        cancelado = true;
    };
  }, [search, category, paginaAnime, paginaManga]);

  //para reiniciar las paginas al cambiar busqueda o categoria
  useEffect(() => {
    setPaginaAnime(1);
    setPaginaManga(1);
  }, [search, category]);

  return (
    <main className={styles.main}>
      <header className={styles.encabezado}>
        <h1 className={styles.titulo}>Resultados de búsqueda</h1>

        <p className={styles.busqueda}>
          Resultados para: <strong>{search}</strong>
        </p>
      </header>

      {loading && <p className={styles.mensaje}>Buscando...</p>}

      {error && <p className={styles.error}>{error}</p>}

      {!loading && !error && (
        <>
          {animes.length > 0 && (
            <section className={styles.seccion}>
              <h2 className={styles.subtitulo}>Animes</h2>

              <MiniCard animes={animes} tipoContenido="anime" limit={25} />

              {/*controles de paginacion de anime*/}
              <div className={styles.paginacion}>
                <button
                  onClick={() => setPaginaAnime((pagina) => pagina - 1)}
                  disabled={paginaAnime === 1 || loading}
                >
                  Anterior
                </button>

                <span>Página {paginaAnime}</span>

                <button
                  onClick={() => setPaginaAnime((pagina) => pagina + 1)}
                  disabled={!hayMasAnime || loading}
                >
                  Siguiente
                </button>
              </div>
            </section>
          )}

          {mangas.length > 0 && (
            <section className={styles.seccion}>
              <h2 className={styles.subtitulo}>Mangas</h2>
              <MiniCard animes={mangas} tipoContenido="manga" limit={25} />

              {/*controles de paginacion de manga*/}
              <div className={styles.paginacion}>
                <button
                  onClick={() => setPaginaManga((pagina) => pagina - 1)}
                  disabled={paginaManga === 1 || loading}
                >
                  Anterior
                </button>

                <span>Página {paginaManga}</span>

                <button
                  onClick={() => setPaginaManga((pagina) => pagina + 1)}
                  disabled={!hayMasManga || loading}
                >
                  Siguiente
                </button>
              </div>
            </section>
          )}

          {animes.length === 0 && mangas.length === 0 && (
            <p className={styles.mensaje}>No se encontraron resultados.</p>
          )}
        </>
      )}
    </main>
  );
}

export default Search;
