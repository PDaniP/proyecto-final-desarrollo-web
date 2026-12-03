function TablaAnime({ datos = [], onEditar }) {
  return (
    <div>
      <table>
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
              <td>{indice + 1}</td>

              <td>
                <img
                  src={anime.animeCoverImage}
                  alt={`Portada de ${anime.animeTitle}`}
                  width="60"
                />
              </td>

              {/*Titulo como enlace*/}
              <td>
                <a href={`/anime/${anime.animeid}`}>
                  {anime.animeTitle}
                </a>
              </td>

              {/*muestro el progreso de los episodios*/}
              <td>
                <div>
                  <button type="button" disabled>
                    -
                  </button>

                  <span>
                    {anime.episodiosVistos ?? 0} /{" "}
                    {anime.episodiosTotales ?? "?"}  
                  </span>

                  <button type="button" disabled>
                    +
                  </button>
                </div>
              </td>

              {/*enlace al modal*/}
              <td>
                <a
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