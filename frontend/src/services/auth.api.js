const API_URL = "http://localhost:3000";

//solicitudes al server, controlo respuestas y errores
async function request(path, { method = "GET", body } = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    method,
    credentials: "include",
    ...(body === undefined
      ? {}
      : {
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        }),
  });

  //obtengo los datos de la respuesta en formato JSON
  let data = {};
  try {
    data = await response.json();
  } catch {
    // Some successful responses may not contain JSON.
  }
  //veo si la solicitud fallo
  if (!response.ok) {
    const error = new Error(
      data.message || data.error || `Error ${response.status}`
    );
    error.status = response.status;
    throw error;
  }

  return data;
}

//envio datos de inicio de sesion
export function login(username, password) {
  return request("/users/login", {
    method: "POST",
    body: { username, password },
  });
}
//envio datos de registro
export function register(username, email, password) {
  return request("/users/register", {
    method: "POST",
    body: { username, email, password },
  });
}
//consulto datos del usuario activo
export function getCurrentUser() {
  return request("/users/current");
}
//cierro sesion
export function logout() {
  return request("/users/logout", { method: "POST" });
}