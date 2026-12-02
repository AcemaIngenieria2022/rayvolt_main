import { expansion } from "@/data/contenido";
import BotonCinta from "@/components/shared/BotonCinta";
import TituloCinta from "@/components/shared/TituloCinta";
import styles from "./Expansion.module.css";

export default function Expansion() {
  const { presentesEn, textoDerecha, seParte } = expansion;
  return (
    <section id="mapa" className={styles.expansion}>
      <img src="/imagenes/figma/estrella-izq.png" alt="" aria-hidden="true" className={styles.estrellaIzq} />
      <img src="/imagenes/figma/estrella-der.png" alt="" aria-hidden="true" className={styles.estrellaDer} />

      <div className={`contenedor ${styles.grilla}`}>
        <div className={styles.izquierda}>
          <img src="/imagenes/figma/logo.png" alt="Ray Volt" width={221} height={91} className={styles.logo} />

          <div className={styles.presentes}>
            <div>
              <h3 className={styles.subtitulo}>{presentesEn.titulo}</h3>
              <p className={styles.texto}>{presentesEn.texto}</p>
            </div>
            <span className={styles.separador} aria-hidden="true" />
            <p className={`${styles.texto} ${styles.textoDer}`}>{textoDerecha}</p>
          </div>

          <TituloCinta giro={-1.22} className={styles.cintaSeParte}>
            {seParte.titulo}
          </TituloCinta>
          <p className={styles.textoLigero}>{seParte.texto}</p>
          <div className={styles.botones}>
            {seParte.botones.map((b) => (
              <BotonCinta key={b.label} href={b.href}>
                {b.label}
              </BotonCinta>
            ))}
          </div>
        </div>

        <div className={styles.derecha}>
          <TituloCinta giro={3.59} className={styles.cintaExpansion}>
            {expansion.titulo}
          </TituloCinta>
          <img
            src={expansion.mapa}
            alt="Mapa de Colombia con las estaciones Ray Volt"
            width={1011}
            height={820}
            className={styles.mapa}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
