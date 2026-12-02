function CardsAnime({ datos = [], onEditar}) {
    return (
        <div>
            {datos.map((anime, indice) => (
                <article key={anime.animeid}>
                    {/*posicion*/}
                    <p>N.º {indice + 1}</p>

                    {/*imagen*/}
                    <img 
                        src={anime.animeCoverImage} 
                        alt={`Portada de ${anime.animeTitle}`}
                        width="120"
                    />

                    {/*titulo*/}
                    <h3>
                        <a href={`/anime/${anime.animeid}`}>
                            {anime.animeTitle}
                        </a>
                    </h3>

                    {/*progreso*/}
                    <div>
                        <p>Episodios</p>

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

                    {/*editar*/}
                    <div>
                        <a 
                            href="#"
                            onClick={(e) => {
                                e.preventDefault();
                                onEditar(anime);
                            }}
                        >
                            Editar
                        </a>
                    </div>
                </article>
            ))}
        </div>
    )
}

export default CardsAnime;