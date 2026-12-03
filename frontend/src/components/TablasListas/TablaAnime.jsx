import styles from "./TablasListas.module.css";

function TablaAnime({ datos = [], onEditar }) {
  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>N.º</th>
            <th>Portada</th>
            <th>Título</th>
            <th>Progreso</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {datos.map((anime, indice) => (
            <tr key={anime.animeid}>
              {/*mostrar portada*/}
              <td className={styles.indexCell}>{indice + 1}</td>

              <td>
                <img
                  src={anime.animeCoverImage}
                  alt={`Portada de ${anime.animeTitle}`}
                  className={styles.cover}
                />
              </td>

              {/*Titulo como enlace*/}
              <td>
                <a className={styles.workLink} href={`/anime/${anime.animeid}`}>
                  {anime.animeTitle}
                </a>
              </td>

              {/*muestro el progreso de los episodios*/}
              <td>
                <div className={styles.progress}>
                  <button className={styles.progressButton} type="button" disabled aria-label="Reducir episodios vistos">
                    -
                  </button>

                  <span>
                    {anime.episodiosVistos ?? 0} /{" "}
                    {anime.episodiosTotales ?? "?"}  
                  </span>

                  <button className={styles.progressButton} type="button" disabled aria-label="Aumentar episodios vistos">
                    +
                  </button>
                </div>
              </td>

              {/*enlace al modal*/}
              <td>
                <a
                  className={styles.editLink}
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    onEditar(anime);
                  }}
                >
                  Editar
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TablaAnime;