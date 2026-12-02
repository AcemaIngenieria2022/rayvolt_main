import styles from "./BotonCinta.module.css";

// Botón tipo "cinta" del diseño (SABER MÁS, VER MAPA, ENVIAR).
// variante: "menta" (fondo verde, texto morado) u "oscuro" (fondo morado oscuro, texto blanco).
export default function BotonCinta({ children, href, variante = "menta", type, ...props }) {
  const clase = `${styles.boton} ${styles[variante]}`;
  if (href) {
    return (
      <a href={href} className={clase} {...props}>
        <span className={styles.texto}>{children}</span>
      </a>
    );
  }
  return (
    <button type={type || "button"} className={clase} {...props}>
      <span className={styles.texto}>{children}</span>
    </button>
  );
}
