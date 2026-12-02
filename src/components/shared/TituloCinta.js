import styles from "./TituloCinta.module.css";

// Título en mayúsculas sobre una cinta morada inclinada (EXPANSIÓN, SÉ PARTE, CONTÁCTANOS...).
export default function TituloCinta({ children, as: Tag = "h2", giro = -1.3, tamano = "grande", className = "" }) {
  return (
    <Tag
      className={`${styles.cinta} ${styles[tamano]} ${className}`}
      style={{ "--giro": `${giro}deg` }}
    >
      {children}
    </Tag>
  );
}
