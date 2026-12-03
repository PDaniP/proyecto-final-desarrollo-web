import styles from "./TablasListas.module.css";

function TablaManga({ datos = [], onEditar }) {
    return (
        <div className={styles.tableWrap}>
            <table className={styles.table}>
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
                            <td className={styles.indexCell}>{indice + 1}</td>

                            {/*portada*/}
                            <td>
                                <img 
                                    src={manga.mangaCoverImage} 
                                    alt={`Portada de ${manga.mangaTitle}`}
                                    className={styles.cover}
                                />
                            </td>

                            {/*titulo*/}
                            <td>
                                <a className={styles.workLink} href={`/manga/${manga.mangaid}`}>
                                    {manga.mangaTitle}
                                </a>
                            </td>

                            {/*capitulos*/}
                            <td>
                                <div className={styles.progress}>
                                    <button className={styles.progressButton} type="button" disabled aria-label="Reducir capítulos leídos">
                                        -
                                    </button>

                                    <span>
                                        {manga.capitulosLeidos ?? 0} /{" "}
                                        {manga.capitulosTotales ?? "?"}
                                    </span>

                                    <button className={styles.progressButton} type="button" disabled aria-label="Aumentar capítulos leídos">
                                        +
                                    </button>
                                </div>
                            </td>

                            {/*volumenes*/}
                            <td>
                                <div className={styles.progress}>
                                    <button className={styles.progressButton} type="button" disabled aria-label="Reducir volúmenes leídos">
                                        -
                                    </button>

                                    <span>
                                        {manga.volumenesLeidos ?? 0} /{" "}
                                        {manga.volumenesTotales ?? "?"}
                                    </span>

                                    <button className={styles.progressButton} type="button" disabled aria-label="Aumentar volúmenes leídos">
                                        +
                                    </button>
                                </div>
                            </td>

                            {/*editar*/}
                            <td>
                                <a 
                                    className={styles.editLink}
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