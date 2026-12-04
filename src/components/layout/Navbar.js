"use client";

import { useState } from "react";
import Link from "next/link";
import { menu, funciones } from "@/data/contenido";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [abierto, setAbierto] = useState(false);
  const cerrar = () => setAbierto(false);

  return (
    <header className={styles.barra}>
      <div className={styles.interior}>
        <Link href="/#inicio" className={styles.logo} onClick={cerrar} aria-label="Ray Volt, ir al inicio">
          <img src="/imagenes/figma/logo.png" alt="Ray Volt" width={156} height={64} />
        </Link>

        <button
          type="button"
          className={styles.hamburguesa}
          aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={abierto}
          aria-controls="menu-principal"
          onClick={() => setAbierto((v) => !v)}
        >
          <span className={abierto ? styles.lineasAbiertas : styles.lineas} />
        </button>

        <nav id="menu-principal" className={`${styles.menu} ${abierto ? styles.menuAbierto : ""}`}>
          <ul>
            {menu.map((item) => (
              <li key={item.href}>
                <Link href={`/${item.href}`} onClick={cerrar}>
                  {item.label}
                </Link>
              </li>
            ))}
            {/* Botón Login: se muestra con funciones.mostrarLogin en src/data/contenido.js */}
            {funciones.mostrarLogin && (
              <li>
                <Link href="/login" className={styles.login} onClick={cerrar}>
                  Login
                </Link>
              </li>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
}
