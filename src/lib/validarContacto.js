// Validación compartida entre el formulario (cliente) y la ruta /api/contact (servidor).
export const LIMITES = { nombre: 80, apellido: 80, correo: 120, mensaje: 3000 };
const CORREO_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validarContacto(datos) {
  const d = {
    nombre: String(datos?.nombre ?? "").trim(),
    apellido: String(datos?.apellido ?? "").trim(),
    correo: String(datos?.correo ?? "").trim(),
    mensaje: String(datos?.mensaje ?? "").trim(),
  };
  const errores = {};
  if (!d.nombre) errores.nombre = "Escribe tu nombre.";
  if (!d.apellido) errores.apellido = "Escribe tu apellido.";
  if (!d.correo) errores.correo = "Escribe tu correo electrónico.";
  else if (!CORREO_RE.test(d.correo)) errores.correo = "El correo no es válido.";
  if (!d.mensaje) errores.mensaje = "Escribe tu mensaje.";
  for (const [campo, max] of Object.entries(LIMITES)) {
    if (!errores[campo] && d[campo].length > max) errores[campo] = `Máximo ${max} caracteres.`;
  }
  return { datos: d, errores };
}
