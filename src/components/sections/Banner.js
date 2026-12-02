"use client";

import { useCallback, useEffect, useState } from "react";
import { banner } from "@/data/contenido";
import BotonCinta from "@/components/shared/BotonCinta";
import styles from "./Banner.module.css";

const INTERVALO_MS = 7000;

export default function Banner() {
  const [actual, setActual] = useState(0);
  const [pausado, setPausado] = useState(false);
  const total = banner.length;

  const ir = useCallback((i) => setActual((i + total) % total), [total]);

  useEffect(() => {
    if (pausado || total < 2) return;
    const id = setInterval(() => setActual((a) => (a + 1) % total), INTERVALO_MS);
    return () => clearInterval(id);
  }, [pausado, total]);

  return (
    <section
      id="inicio"
      className={styles.banner}
      aria-roledescription="carrusel"
      aria-label="Destacados Ray Volt"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
    >
      {banner.map((slide, i) => (
        <div
          key={i}
          className={`${styles.slide} ${i === actual ? styles.activo : ""}`}
          aria-hidden={i !== actual}
          role="group"
          aria-roledescription="diapositiva"
          aria-label={`${i + 1} de ${total}`}
        >
          <img src={slide.imagen} alt="" className={styles.imagen} />
          <div className={styles.contenido}>
            <h1 className={styles.titulo}>{slide.titulo}</h1>
            <p className={styles.texto}>{slide.texto}</p>
            <BotonCinta href={slide.boton.href} variante="oscuro" tabIndex={i === actual ? 0 : -1}>
              {slide.boton.label}
            </BotonCinta>
          </div>
        </div>
      ))}

      <button type="button" className={`${styles.flecha} ${styles.izquierda}`} onClick={() => ir(actual - 1)} aria-label="Anterior">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8" /></svg>
      </button>
      <button type="button" className={`${styles.flecha} ${styles.derecha}`} onClick={() => ir(actual + 1)} aria-label="Siguiente">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 4 8 8-8 8" /></svg>
      </button>

      <div className={styles.puntos}>
        {banner.map((_, i) => (
          <button
            key={i}
            type="button"
            className={`${styles.punto} ${i === actual ? styles.puntoActivo : ""}`}
            onClick={() => ir(i)}
            aria-label={`Ir a la diapositiva ${i + 1}`}
            aria-current={i === actual}
          />
        ))}
      </div>
    </section>
  );
}
