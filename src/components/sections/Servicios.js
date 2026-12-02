import { servicios } from "@/data/contenido";
import BotonCinta from "@/components/shared/BotonCinta";
import TituloCinta from "@/components/shared/TituloCinta";
import styles from "./Servicios.module.css";

// Inclinaciones del diseño para foto, cinta y botón de cada tarjeta.
const GIROS = [
  { foto: -2.1, cinta: -1.34, boton: 0 },
  { foto: 1.91, cinta: 0.72, boton: 4.66 },
  { foto: -2.1, cinta: -1.34, boton: 0 },
];

export default function Servicios() {
  return (
    <section id="servicios" className={styles.servicios}>
      <img src="/imagenes/figma/r-fondo.png" alt="" className={styles.marcaAgua} aria-hidden="true" />
      <h2 className="sr-only">Productos y servicios</h2>
      <div className={`contenedor ${styles.grilla}`}>
        {servicios.map((s, i) => (
          <article key={s.titulo} className={styles.tarjeta}>
            <div className={styles.foto} style={{ transform: `rotate(${GIROS[i].foto}deg)` }}>
              {s.imagen ? <img src={s.imagen} alt={s.titulo} /> : <span className={styles.fotoPendiente}>Foto pendiente</span>}
            </div>
            <TituloCinta as="h3" tamano="mediana" giro={GIROS[i].cinta} className={styles.cinta}>
              {s.titulo}
            </TituloCinta>
            <p className={styles.texto}>{s.texto}</p>
            <div style={{ transform: `rotate(${GIROS[i].boton}deg)` }}>
              <BotonCinta href={s.href}>Saber más</BotonCinta>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
