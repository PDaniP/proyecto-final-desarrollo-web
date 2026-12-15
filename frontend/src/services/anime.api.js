import axios from "axios";

//obtiene los animes de la temporada actual
export const getCurrentSeason = async (page = 1, perPage = 50) => {
    const response = await axios.get(
        "http://localhost:3000/anime/current-season",
        {
            params: { page, perPage }
        }
    );

    return response.data.data.Page.media;
}
//obtengo los animes de la temp actual 
export const getAllCurrentSeasonAnime = async () => {
    const perPage = 50;
    const animes = [];
    let page = 1;
    let animesDeLaPagina;

    do {
        //consulto los animes de la pagina actual y los agrego al listado
        animesDeLaPagina = await getCurrentSeason(page, perPage);
        animes.push(...animesDeLaPagina);
        page += 1;
    } while (animesDeLaPagina.length === perPage);

    return animes;
};
//obtengo los 5 animes mejor puntuados
export const getTopRatedAnime = async () => {
    const response = await axios.get(
        "http://localhost:3000/anime",
        {
            params: {
                page: 1,
                perPage: 5,
                sort: "SCORE_DESC"
            }
        }
    );

    return response.data.data.Page.media;
}
//obtengo lso 5 animes mas populares de un genero determiando
export const getAnimeByGenre = async (genre) => {
    const response = await axios.get(
        "http://localhost:3000/anime",
        {
            params: {
                page: 1,
                perPage: 5,
                sort: "POPULARITY_DESC",
                genre
            }
        }
    );

    return response.data.data.Page.media;
}
//obtengo una pagina de anime aplicando los filtros recibidos
export const getAnimePage = async ({
    page = 1,
    perPage = 25,
    sort = "POPULARITY_DESC",
    genre, 
    search
} = {}) => {
    const response = await axios.get(
        "http://localhost:3000/anime",
        {
            params: { page, perPage, sort, genre, search }
        }
    );
    //verifico que la respursta sea la esperada
    const animePage = response.data?.data?.Page;

    if (
        !Array.isArray(animePage?.media) ||
        typeof animePage.pageInfo?.hasNextPage !== "boolean"
    ) {
        throw new Error("La respuesta de anime no contiene información de paginación.");
    }

    return {
        items: animePage.media,
        hasNextPage: animePage.pageInfo.hasNextPage,
    };
};
//obtengo el catalogo de animes desde el servidor
export const getAnimeCatalog = async () => {
    const response = await axios.get("http://localhost:3000/anime/catalog");
    return response.data;
};