import { NextResponse } from "next/server";
import { enviarCorreo } from "@/lib/mailer";
import { validarContacto } from "@/lib/validarContacto";

export const runtime = "nodejs";

const escapar = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export async function POST(request) {
  let cuerpo;
  try {
    cuerpo = await request.json();
  } catch {
    return NextResponse.json({ ok: false, mensaje: "Solicitud inválida." }, { status: 400 });
  }

  // Campo trampa contra bots: las personas no lo ven ni lo llenan.
  if (cuerpo?.sitio) {
    return NextResponse.json({ ok: true });
  }

  const { datos, errores } = validarContacto(cuerpo);
  if (Object.keys(errores).length) {
    return NextResponse.json({ ok: false, mensaje: "Revisa los campos marcados.", errores }, { status: 400 });
  }

  const { nombre, apellido, correo, mensaje } = datos;
  const nombreCompleto = `${nombre} ${apellido}`;

  try {
    await enviarCorreo({
      asunto: `Nuevo contacto desde la web Ray Volt: ${nombreCompleto}`,
      responderA: correo,
      texto: `Nombre: ${nombreCompleto}\nCorreo: ${correo}\n\nMensaje:\n${mensaje}`,
      html: `
        <h2 style="color:#2a1242">Nuevo mensaje desde el formulario de Ray Volt</h2>
        <p><strong>Nombre:</strong> ${escapar(nombreCompleto)}</p>
        <p><strong>Correo:</strong> ${escapar(correo)}</p>
        <p><strong>Mensaje:</strong></p>
        <p style="white-space:pre-wrap">${escapar(mensaje)}</p>
      `,
    });
    return NextResponse.json({ ok: true, mensaje: "¡Gracias! Recibimos tu mensaje y te contactaremos pronto." });
  } catch (error) {
    console.error("[api/contact] Error enviando el correo:", error);
    return NextResponse.json(
      { ok: false, mensaje: "No pudimos enviar tu mensaje. Intenta de nuevo en unos minutos." },
      { status: 500 }
    );
  }
}
