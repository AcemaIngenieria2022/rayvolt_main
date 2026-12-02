import { empresa } from "@/data/contenido";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`contenedor ${styles.interior}`}>
        <img src="/imagenes/figma/logo.png" alt="Ray Volt" width={221} height={91} className={styles.logo} />
        <div className={styles.datos}>
          <div>
            <p className={styles.etiqueta}>Email</p>
            <a href={`mailto:${empresa.email}`}>{empresa.email}</a>
          </div>
          <div>
            <p className={styles.etiqueta}>Contacto</p>
            <a href={empresa.telefonoHref}>{empresa.telefono}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
