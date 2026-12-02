import { appSeccion } from "@/data/contenido";
import styles from "./AppSeccion.module.css";

export default function AppSeccion() {
  return (
    <section id="app" className={styles.app}>
      <img src="/imagenes/figma/rayo.png" alt="" aria-hidden="true" className={`${styles.rayo} ${styles.rayoDer}`} />
      <img src="/imagenes/figma/rayo.png" alt="" aria-hidden="true" className={`${styles.rayo} ${styles.rayoIzq}`} />

      <div className="contenedor">
        <h2 className={styles.titulo}>{appSeccion.titulo}</h2>
        <div className={styles.linea} aria-hidden="true" />
      </div>

      <ul className={styles.celulares}>
        {appSeccion.capturas.map((c, i) => (
          <li key={c.src} className={i % 2 === 0 ? styles.bajo : styles.alto} style={{ "--retraso": `${i * 0.6}s` }}>
            <img src={c.src} alt={c.alt} width={341} height={588} loading="lazy" />
          </li>
        ))}
      </ul>
    </section>
  );
}
