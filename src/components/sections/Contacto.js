"use client";

import { useState } from "react";
import { contacto } from "@/data/contenido";
import BotonCinta from "@/components/shared/BotonCinta";
import TituloCinta from "@/components/shared/TituloCinta";
import styles from "./Contacto.module.css";

const VACIO = { nombre: "", apellido: "", correo: "", mensaje: "" };
const CORREO_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validar(datos) {
  const errores = {};
  if (!datos.nombre.trim()) errores.nombre = "Escribe tu nombre.";
  if (!datos.apellido.trim()) errores.apellido = "Escribe tu apellido.";
  if (!datos.correo.trim()) errores.correo = "Escribe tu correo electrónico.";
  else if (!CORREO_RE.test(datos.correo.trim())) errores.correo = "El correo no es válido.";
  if (!datos.mensaje.trim()) errores.mensaje = "Escribe tu mensaje.";
  return errores;
}

export default function Contacto() {
  const [datos, setDatos] = useState(VACIO);
  const [errores, setErrores] = useState({});
  const [estado, setEstado] = useState(null); // null | "ok" | "error"

  const cambiar = (e) => {
    const { name, value } = e.target;
    setDatos((d) => ({ ...d, [name]: value }));
    if (errores[name]) setErrores((er) => ({ ...er, [name]: undefined }));
  };

  const enviar = (e) => {
    e.preventDefault();
    const encontrados = validar(datos);
    setErrores(encontrados);
    if (Object.keys(encontrados).length) {
      setEstado("error");
      return;
    }
    // Paso 2 del plan: aquí se conectará fetch('/api/contact') para enviar el correo.
    setEstado("ok");
    setDatos(VACIO);
  };

  const campo = (name, label, props = {}) => (
    <label className={styles.campo}>
      <span className={styles.etiqueta}>
        {label} <small>(Obligatorio)</small>
      </span>
      {props.multilinea ? (
        <textarea name={name} value={datos[name]} onChange={cambiar} rows={5} aria-invalid={!!errores[name]} />
      ) : (
        <input name={name} value={datos[name]} onChange={cambiar} type={props.type || "text"} autoComplete={props.autoComplete} aria-invalid={!!errores[name]} />
      )}
      {errores[name] && <span className={styles.error}>{errores[name]}</span>}
    </label>
  );

  return (
    <section id="contacto" className={styles.contacto}>
      <div className={`contenedor ${styles.grilla}`}>
        <div className={styles.izquierda}>
          <TituloCinta giro={-1.22}>{contacto.titulo}</TituloCinta>
          <p className={styles.texto}>{contacto.texto}</p>
          <p className={styles.texto}>{contacto.textoSecundario}</p>
        </div>

        <form className={styles.formulario} onSubmit={enviar} noValidate>
          <div className={styles.fila}>
            {campo("nombre", "Nombre", { autoComplete: "given-name" })}
            {campo("apellido", "Apellido", { autoComplete: "family-name" })}
          </div>
          {campo("correo", "Correo electrónico", { type: "email", autoComplete: "email" })}
          {campo("mensaje", "Mensaje", { multilinea: true })}

          <div className={styles.acciones}>
            <BotonCinta type="submit">Enviar</BotonCinta>
            {estado === "ok" && (
              <p className={styles.aviso} role="status">
                Mensaje listo. (El envío por correo se conecta en el siguiente paso.)
              </p>
            )}
            {estado === "error" && (
              <p className={`${styles.aviso} ${styles.avisoError}`} role="alert">
                Revisa los campos marcados.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
