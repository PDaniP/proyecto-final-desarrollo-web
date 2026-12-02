import { useState } from "react";
import EditarObraModal from "./EditarObraModal";
import TablaAnime from "./TablaAnime";
import TablaManga from "./Tablamanga";
import CardsAnime from "./CardsAnime";
import CardsManga from "./CardsManga";

function TablasListas({
  titulo,
  datos = [],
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

  //obtengo la lista correspondiente al tipo de contenido
  const listaActualContenido =
    typeof listaActual === "object"
      ? listaActual[tipoContenido]
      : listaActual;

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

  //filtro las cosas segun tipo contenido y texto buscado
  const datosFiltrados = datos.filter((obra) => {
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
  if (cargando) {
    return (
      <section>
        <h1>{titulo}</h1>
        <p>Cargando listas...</p>
      </section>
    );
  }
  //por si ocurre un error al obtener datos
  if (error) {
    return (
      <section>
        <h1>{titulo}</h1>
        <p>{error}</p>
      </section>
    );
  }

  return (
    <section>
      {/*encabezado de la pagina*/}
      <h1>{titulo}</h1>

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
          onGuardar={(obra, nuevaLista) => {
            console.log("Cambiar lista:", obra, nuevaLista);
          }}
          onEliminar={(obra) => {
            console.log("Eliminar obra:", obra);
          }}
        />
      )}
    </section>
  );
}

export default TablasListas;
