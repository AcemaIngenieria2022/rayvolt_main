"use client";

import { useState } from "react";
import { contacto } from "@/data/contenido";
import BotonCinta from "@/components/shared/BotonCinta";
import TituloCinta from "@/components/shared/TituloCinta";
import { validarContacto, LIMITES } from "@/lib/validarContacto";
import styles from "./Contacto.module.css";

const VACIO = { nombre: "", apellido: "", correo: "", mensaje: "", sitio: "" };

export default function Contacto() {
  const [datos, setDatos] = useState(VACIO);
  const [errores, setErrores] = useState({});
  const [enviando, setEnviando] = useState(false);
  const [aviso, setAviso] = useState(null); // { tipo: "ok" | "error", texto }

  const cambiar = (e) => {
    const { name, value } = e.target;
    setDatos((d) => ({ ...d, [name]: value }));
    if (errores[name]) setErrores((er) => ({ ...er, [name]: undefined }));
  };

  const enviar = async (e) => {
    e.preventDefault();
    const { errores: encontrados } = validarContacto(datos);
    setErrores(encontrados);
    if (Object.keys(encontrados).length) {
      setAviso({ tipo: "error", texto: "Revisa los campos marcados." });
      return;
    }

    setEnviando(true);
    setAviso(null);
    try {
      const respuesta = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos),
      });
      const resultado = await respuesta.json().catch(() => ({}));
      if (respuesta.ok && resultado.ok) {
        setAviso({ tipo: "ok", texto: resultado.mensaje || "¡Gracias! Recibimos tu mensaje." });
        setDatos(VACIO);
      } else {
        if (resultado.errores) setErrores(resultado.errores);
        setAviso({ tipo: "error", texto: resultado.mensaje || "No pudimos enviar tu mensaje. Intenta de nuevo." });
      }
    } catch {
      setAviso({ tipo: "error", texto: "No hay conexión. Revisa tu internet e intenta de nuevo." });
    } finally {
      setEnviando(false);
    }
  };

  const campo = (name, label, props = {}) => (
    <label className={styles.campo}>
      <span className={styles.etiqueta}>
        {label} <small>(Obligatorio)</small>
      </span>
      {props.multilinea ? (
        <textarea name={name} value={datos[name]} onChange={cambiar} rows={5} maxLength={LIMITES[name]} aria-invalid={!!errores[name]} />
      ) : (
        <input name={name} value={datos[name]} onChange={cambiar} maxLength={LIMITES[name]} type={props.type || "text"} autoComplete={props.autoComplete} aria-invalid={!!errores[name]} />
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

          {/* Campo trampa anti-spam: oculto para las personas */}
          <input
            type="text"
            name="sitio"
            value={datos.sitio}
            onChange={cambiar}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className={styles.trampa}
          />

          <div className={styles.acciones}>
            <BotonCinta type="submit" disabled={enviando}>
              {enviando ? "Enviando…" : "Enviar"}
            </BotonCinta>
            {aviso && (
              <p
                className={`${styles.aviso} ${aviso.tipo === "error" ? styles.avisoError : ""}`}
                role={aviso.tipo === "error" ? "alert" : "status"}
              >
                {aviso.texto}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
