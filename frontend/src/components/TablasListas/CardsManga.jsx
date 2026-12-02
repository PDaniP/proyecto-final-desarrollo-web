function CardsManga({ datos = [], onEditar}) {
    return (
        <div>
            {datos.map((manga, indice) => (
                <article key={manga.mangaid}>
                    {/*posicion*/}
                    <p>N.º {indice + 1}</p>

                    {/*portada*/}
                    <img 
                        src={manga.mangaCoverImage}
                        alt={`Portada de ${manga.mangaTitle}`}
                        width="120" 
                    />

                    {/*titulo*/}
                    <h3>
                        <a href={`/manga/${manga.mangaid}`}>
                            {manga.mangaTitle} 
                        </a>
                    </h3>

                    {/*capitulos*/}
                    <div>
                        <p>Capítulos leídos</p>
                        <button type="button" disabled>
                            -
                        </button>

                        <span>
                            {manga.capitulosLeidos ?? 0} / {manga.capitulosTotales ?? "?"}
                        </span>

                        <button type="button" disabled>
                            +
                        </button>                        
                    </div>

                    {/*volumenes*/}
                    <div>
                        <p>Volúmenes leídos</p>
                        <button type="button" disabled>
                            -
                        </button>

                        <span>
                            {manga.volumenesLeidos ?? 0} / {manga.volumenesTotales ?? "?"}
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
                                onEditar(manga);
                            }}
                        >
                            Editar
                        </a>
                    </div>
                </article>
            ))}
        </div>
    );
}

export default CardsManga;