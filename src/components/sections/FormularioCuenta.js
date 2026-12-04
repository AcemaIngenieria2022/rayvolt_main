"use client";

import { useState } from "react";
import BotonCinta from "@/components/shared/BotonCinta";
import TituloCinta from "@/components/shared/TituloCinta";
import styles from "./FormularioCuenta.module.css";

// Pantalla "Login" del Figma (crear cuenta). Por ahora es solo visual: valida los campos
// pero no crea cuentas; eso se conecta cuando exista el sistema de usuarios.
const CAMPOS = [
  { name: "nombre", label: "Nombre", autoComplete: "given-name" },
  { name: "apellido", label: "Apellido", autoComplete: "family-name" },
  { name: "correo", label: "Correo electrónico", type: "email", autoComplete: "email" },
  { name: "clave", label: "Contraseña", type: "password", autoComplete: "new-password" },
  { name: "clave2", label: "Repetir contraseña", type: "password", autoComplete: "new-password" },
];

const VACIO = { nombre: "", apellido: "", correo: "", clave: "", clave2: "", terminos: false };

function validar(d) {
  const e = {};
  for (const c of CAMPOS) if (!String(d[c.name]).trim()) e[c.name] = "Campo obligatorio.";
  if (!e.correo && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.correo.trim())) e.correo = "El correo no es válido.";
  if (!e.clave && d.clave.length < 8) e.clave = "Mínimo 8 caracteres.";
  if (!e.clave2 && d.clave2 !== d.clave) e.clave2 = "Las contraseñas no coinciden.";
  if (!d.terminos) e.terminos = "Debes aceptar los términos y condiciones.";
  return e;
}

export default function FormularioCuenta() {
  const [datos, setDatos] = useState(VACIO);
  const [errores, setErrores] = useState({});
  const [aviso, setAviso] = useState(null);

  const cambiar = (e) => {
    const { name, value, type, checked } = e.target;
    setDatos((d) => ({ ...d, [name]: type === "checkbox" ? checked : value }));
    if (errores[name]) setErrores((er) => ({ ...er, [name]: undefined }));
  };

  const enviar = (e) => {
    e.preventDefault();
    const encontrados = validar(datos);
    setErrores(encontrados);
    if (Object.keys(encontrados).length) {
      setAviso({ tipo: "error", texto: "Revisa los campos marcados." });
      return;
    }
    setAviso({ tipo: "ok", texto: "Vista de demostración: la creación de cuentas estará disponible pronto." });
    setDatos(VACIO);
  };

  return (
    <section className={styles.fondo}>
      <div className={styles.tarjeta}>
        <img src="/imagenes/figma/r-fondo.png" alt="" aria-hidden="true" className={styles.marcaAgua} />
        <img src="/imagenes/figma/logo.png" alt="Ray Volt" width={221} height={91} className={styles.logo} />
        <TituloCinta as="h1" tamano="mediana" giro={-2} className={styles.titulo}>
          LOGIN
        </TituloCinta>

        <form className={styles.formulario} onSubmit={enviar} noValidate>
          {CAMPOS.map((c) => (
            <label key={c.name} className={styles.campo}>
              <span className={styles.etiqueta}>
                {c.label} <small>(Obligatorio)</small>
              </span>
              <input
                name={c.name}
                type={c.type || "text"}
                value={datos[c.name]}
                onChange={cambiar}
                autoComplete={c.autoComplete}
                aria-invalid={!!errores[c.name]}
              />
              {errores[c.name] && <span className={styles.error}>{errores[c.name]}</span>}
            </label>
          ))}

          <label className={styles.terminos}>
            <span className={styles.enlace}>Términos y condiciones</span>
            <input type="checkbox" name="terminos" checked={datos.terminos} onChange={cambiar} aria-invalid={!!errores.terminos} />
          </label>
          {errores.terminos && <span className={styles.error}>{errores.terminos}</span>}

          <div className={styles.acciones}>
            <BotonCinta type="submit">Enviar</BotonCinta>
          </div>
          {aviso && (
            <p className={`${styles.aviso} ${aviso.tipo === "error" ? styles.avisoError : ""}`} role={aviso.tipo === "error" ? "alert" : "status"}>
              {aviso.texto}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
