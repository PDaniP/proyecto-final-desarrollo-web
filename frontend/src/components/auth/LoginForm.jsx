import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser, login } from "../../services/auth.api";
import styles from "./LoginForm.module.css";

function LoginForm({ compact = false, onSuccess, notice = "" }) {
  const navigate = useNavigate();

  //guardo los datos ingresados en el formulario
  const [form, setForm] = useState({
    username: "",
    password: "",
  });
  //controlo errores y estado de envio
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  //actualizo los datos del formulario
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: value,
    });
  };

  //controlo el enviodel formulario e inicio de sesion
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.username.trim() || !form.password) {
      setError("Todos los campos son obligatorios");
      return;
    }

    setError("");
    setSubmitting(true);

    try {
      //envio los datos para iniciar sesion
      await login(form.username.trim(), form.password);

      //obtengo los datos del usuario que inicio sesion
      const currentUser = await getCurrentUser();

      //ejecuto la funcion recibida o redirijo al inicio
      if (onSuccess) {
        await onSuccess(currentUser);
      } else {
        navigate("/", { replace: true });
      }
    } catch (error) {
      setError(error.message || "No se pudo iniciar sesión.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={compact ? styles.compactPage : styles.page}>
      <form onSubmit={handleSubmit} className={compact ? styles.compactForm : styles.form}>
        <h2 className={styles.title}>Iniciar sesión</h2>

        {/*muestro los mensajes de aviso y error*/}
        {notice && <p className={styles.success} role="status">{notice}</p>}
        {error && <p className={styles.error}>{error}</p>}

        {/*input para el nombre de usuario*/}
        <input
          type="text"
          name="username"
          placeholder="Nombre de usuario"
          autoComplete="username"
          required
          value={form.username}
          onChange={handleChange}
          className={styles.input}
        />

        {/*input para contraseña*/}
        <input
          type="password"
          name="password"
          placeholder="Contraseña"
          autoComplete="current-password"
          required
          value={form.password}
          onChange={handleChange}
          className={styles.input}
        />

        <button type="submit" className={styles.button} disabled={submitting}>
          {submitting ? "Ingresando..." : "Iniciar sesión"}
        </button>
      </form>
    </div>
  );
}

export default LoginForm;