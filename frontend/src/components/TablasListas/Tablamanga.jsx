function TablaManga({ datos = [], onEditar }) {
    return (
        <div>
            <table>
                <thead>
                    <tr>
                        <th>N.º</th>
                        <th>Portada</th>
                        <th>Título</th>
                        <th>Capítulos</th>
                        <th>Volúmenes</th>
                        <th>Acciones</th>
                    </tr>
                </thead>

                <tbody>
                    {datos.map((manga, indice) => (
                        <tr key={manga.mangaid}>
                            {/*pos del manga en la lista*/}
                            <td>{indice + 1}</td>

                            {/*portada*/}
                            <td>
                                <img 
                                    src={manga.mangaCoverImage} 
                                    alt={`Portada de ${manga.mangaTitle}`}
                                    width="60" 
                                />
                            </td>

                            {/*titulo*/}
                            <td>
                                <a href={`/manga/${manga.mangaid}`}>
                                    {manga.mangaTitle}
                                </a>
                            </td>

                            {/*capitulos*/}
                            <td>
                                <div>
                                    <button type="button" disabled>
                                        -
                                    </button>

                                    <span>
                                        {manga.capitulosLeidos ?? 0} /{" "}
                                        {manga.capitulosTotales ?? "?"}
                                    </span>

                                    <button type="button" disabled>
                                        +
                                    </button>
                                </div>
                            </td>

                            {/*volumenes*/}
                            <td>
                                <div>
                                    <button type="button" disabled>
                                        -
                                    </button>

                                    <span>
                                        {manga.volumenesLeidos ?? 0} /{" "}
                                        {manga.volumenesTotales ?? "?"}
                                    </span>

                                    <button type="button" disabled>
                                        +
                                    </button>
                                </div>
                            </td>

                            {/*editar*/}
                            <td>
                                <a 
                                    href="#"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        onEditar(manga);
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

export default TablaManga;