import { useState, useEffect } from "react";
import EditarObraModal from "./EditarObraModal";
import TablaAnime from "./TablaAnime";
import TablaManga from "./Tablamanga";
import CardsAnime from "./CardsAnime";
import CardsManga from "./CardsManga";
import {
  getAnimeList,
  getMangaList,
  moveAnimeToList,
  removeAnimeFromList,
  moveMangaToList,
  removeMangaFromList,
} from "../../services/lists.api";

function TablasListas({
  titulo,
  cargando = false,
  error = null,
  listaActual,
}) {
  //guardo el tipo de contenido elegido
  const [tipoContenido, setTipoContenido] = useState("anime");
  //guardo el formato de vista
  const [modoVista, setModoVista] = useState("tabla");
  //guardo el texto del buscador
  const [busqueda, setBusqueda] = useState("");
  //guarda la forma de ordenar la lista
  const [ordenamiento, setOrdenamiento] = useState("titulo-asc");
  //guardo la que quiero editar
  const [obraSeleccionada, setObraSeleccionada] = useState(null);
  //controlo si el modal esta abiuerto o cerrado
  const [modalAbierto, setModalAbierto] = useState(false);
  //controlo si se esta realizando una operacion
  const [procesando, setProcesando] = useState(false);
  //guardo errores de operaciones
  const [errorOperacion, setErrorOperacion] = useState("");
  //guardo los errores al cargar las listas desde el back
  const [errorCarga, setErrorCarga] = useState("");
  //guardo una copia local de las series para actaulizar la lista
  const [datosLocales, setDatosLocales] = useState([]);
  //controlo la carga de las listas desde el backend
  const [cargandoLista, setCargandoLista] = useState(false);


  //obtengo la lista correspondiente al tipo de contenido
  const listaActualContenido =
    typeof listaActual === "object"
      ? listaActual[tipoContenido]
      : listaActual;

  //obtengo el nombre del array correspondiente a cada lista
  const obtenerNombreLista = (tipo, lista) => {
    const listas = {
      anime: {
        completado: "animeCompletado",
        enProgreso: "animeEnProgreso",
        planToWatch: "animePlanToWatch",
        dropped: "animeDropped",
      },
      manga: {
        completado: "mangaCompletado",
        enProgreso: "mangaEnProgreso",
        planToRead: "mangaPlanToRead",
        dropped: "mangaDropped",
      },
    };

    return listas[tipo]?.[lista];
  };

  //cargo las series correspondientes al tipo y lista elegido
  const cargarLista = async () => {
    try {
      setCargandoLista(true);
      setErrorCarga("");

      //consulto el back segun tipo de contenido
      const respuesta = 
        tipoContenido === "anime"
          ? await getAnimeList()
          : await getMangaList();

      //obtengo el nombre del array que necesito
      const nombreLista = obtenerNombreLista(
        tipoContenido,
        listaActualContenido
      );

      //guardo las obras encontradas o un array vacio
      setDatosLocales(respuesta?.[nombreLista] ?? []);
    } catch (error) {
      setErrorCarga(error.message);
      setDatosLocales([]);
    } finally {
      setCargandoLista(false);
    }
  };

  //cargo nuevamente cuando cambia el tipo o la lista elegida
  useEffect(() => {
    cargarLista();
  }, [tipoContenido, listaActualContenido]);


  //abro el modal y guardo la obra que quiero editar
  const abrirModalEditar = (obra) => {
    setObraSeleccionada(obra);
    setModalAbierto(true);
  };

  //cierro el modal y limpio la obra seleccionada
  const cerrarModalEditar = () => {
    setModalAbierto(false);
    setObraSeleccionada(null);
  };

  //cambio serie de lista
  const manejarGuardar = async (obra, nuevaLista) => {
    //para evitar ejecutar una operacion con otra en curso
    if (procesando) return;

    setProcesando(true);
    setErrorOperacion("");

    try {
      //elijo la funcion segun tipo de contenido
      if (tipoContenido === "anime") {
        await moveAnimeToList(obra, nuevaLista);
      } else {
        await moveMangaToList(obra, nuevaLista);
      }

      //quito la serie de la lista que estamos viendo
      setDatosLocales((obrasActuales) =>
        obrasActuales.filter((item) =>
          tipoContenido === "anime"
            ? item.animeid !== obra.animeid
            : item.mangaid !== obra.mangaid
        )
      );

      cerrarModalEditar();
    } catch (error) {
      setErrorOperacion(error.message)
    } finally {
      setProcesando(false);
    }
  };

  //elimino serie de la lista
  const manejarEliminar = async (obra) => {
    if (procesando) return;

    //pido confirmacion antes de eliminar
    const confirmar = window.confirm(
      `¿Estas seguro que quieres eliminar "${tipoContenido === "anime" ? obra.animeTitle : obra.mangaTitle}" de tu lista?`
    );

    if (!confirmar) return;

    setProcesando(true);
    setErrorOperacion("");

    try {
      if (tipoContenido === "anime") {
        await removeAnimeFromList(obra, listaActualContenido);
      } else {
        await removeMangaFromList(obra, listaActualContenido);
      }

      //quito la serie eliminada de la vista
      setDatosLocales((obrasActuales) =>
        obrasActuales.filter((item) =>
          tipoContenido === "anime"
            ? item.animeid !== obra.animeid
            : item.mangaid !== obra.mangaid
        )
      );

      cerrarModalEditar();
    } catch (error) {
      setErrorOperacion(error.message);
    } finally {
      setProcesando(false);
    }
  };

  //filtro las cosas segun tipo contenido y texto buscado
  const datosFiltrados = datosLocales.filter((obra) => {
    //elijo el campo que tiene el titulo
    const tituloObra =
      tipoContenido === "anime" ? obra.animeTitle : obra.mangaTitle;

    //comparo el titulo con el texto ingresado
    return tituloObra?.toLowerCase().includes(busqueda.toLowerCase());
  });

  //odeno sin modificar el array original
  const datosOrdenados = [...datosFiltrados].sort((a, b) => {
    //obtengo el titulo segun el tipo de contenido elegido
    const tituloA = tipoContenido === "anime" ? a.animeTitle : a.mangaTitle;

    const tituloB = tipoContenido === "anime" ? b.animeTitle : b.mangaTitle;

    //comparo titulos ignorando mayus y minus
    const comparacion = (tituloA || "").localeCompare(tituloB || "", "es", {
      sensitivity: "base",
    });

    //invierte el resultado cuando es Z-A
    return ordenamiento === "titulo-desc" ? -comparacion : comparacion;
  });

  //aca es cuando obtenermos los datos del servidor
  if (cargando || cargandoLista) {
    return (
      <section>
        <h1>{titulo}</h1>
        <p>Cargando listas...</p>
      </section>
    );
  }
  //por si ocurre un error al obtener datos
  if (error || errorCarga) {
    return (
      <section>
        <h1>{titulo}</h1>
        <p>{error || errorCarga}</p>
      </section>
    );
  }

  return (
    <section>
      {/*encabezado de la pagina*/}
      <h1>{titulo}</h1>
      {errorOperacion && <p>{errorOperacion}</p>}

      {/*selector para alternar entre manga y anime*/}
      <div>
        <button
          type="button"
          className={tipoContenido === "anime" ? "seleccionado" : ""}
          onClick={() => setTipoContenido("anime")}
        >
          Anime
        </button>

        <button
          type="button"
          className={tipoContenido === "manga" ? "seleccionado" : ""}
          onClick={() => setTipoContenido("manga")}
        >
          Manga
        </button>
      </div>

      {/*selector de forma de ver*/}
      <div>
        <button
          type="button"
          className={modoVista === "tabla" ? "seleccionado" : ""}
          onClick={() => setModoVista("tabla")}
        >
          Tabla
        </button>

        <button
          type="button"
          className={modoVista === "cards" ? "seleccionado" : ""}
          onClick={() => setModoVista("cards")}
        >
          Cards
        </button>
      </div>

      {/*buscador*/}
      <div>
        <input
          type="text"
          placeholder={`Buscar ${tipoContenido === "anime" ? "anime" : "manga"}...`}
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
      </div>

      {/*selector del criterio de ordenamiento*/}
      <div>
        <label htmlFor="ordenamiento">Ordenar por:</label>

        <select
          id="ordenamiento"
          value={ordenamiento}
          onChange={(e) => setOrdenamiento(e.target.value)}
        >
          <option value="titulo-asc">Titulo (A-Z)</option>
          <option value="titulo-desc">Titulo (Z-A)</option>
        </select>
      </div>

      {/*lista q corresponde segun la seleccion*/}
      <div>
        <h2>{tipoContenido === "anime" ? "Animes" : "Mangas"}</h2>

        <p>Elementos en encontrados: {datosOrdenados.length}</p>

        {/*vemos en formato tabla*/}
        {modoVista === "tabla" && tipoContenido === "anime" && (
          <TablaAnime
            datos={datosOrdenados}
            onEditar={abrirModalEditar}
          />
        )}

        {modoVista === "tabla" && tipoContenido === "manga" && (
          <TablaManga
            datos={datosOrdenados}
            onEditar={abrirModalEditar} 
          />
        )}

        {/*vemos en formato cards*/}
        {modoVista === "cards" && tipoContenido === "anime" && (
          <CardsAnime 
            datos={datosOrdenados}
            onEditar={abrirModalEditar}
          />
        )}

        {modoVista === "cards" && tipoContenido === "manga" && (
          <CardsManga 
            datos={datosOrdenados}
            onEditar={abrirModalEditar}
          />
        )}

        {/*Mensaje cuando no hay elementos*/}
        {datosFiltrados.length === 0 && (
          <p>
            {busqueda
              ? "No se encotraron obras que coinciden con la busqueda."
              : `Todavia no hay ${tipoContenido === "anime" ? "animes" : "mangas"} en la lista.`}
          </p>
        )}
      </div>

      {/*muestra el modal*/}
      {modalAbierto && obraSeleccionada && (
        <EditarObraModal
          key={`${tipoContenido}-${obraSeleccionada.animeid ?? obraSeleccionada.mangaid}`}
          obra={obraSeleccionada}
          tipoContenido={tipoContenido}
          listaActual={listaActualContenido}
          onClose={cerrarModalEditar}
          onGuardar={manejarGuardar}
          onEliminar={manejarEliminar}
          procesando={procesando}
        />
      )}
    </section>
  );
}

export default TablasListas;
