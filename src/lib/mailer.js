import nodemailer from "nodemailer";

// Configuración por variables de entorno (archivo .env.local en local, panel de Hostinger en producción).
// Ver .env.example.
export function mailerConfigurado() {
  return Boolean(process.env.EMAIL_HOST && process.env.EMAIL_USER && process.env.EMAIL_PASS);
}

function crearTransporte() {
  if (!mailerConfigurado()) {
    // Modo de prueba: sin credenciales, el correo no se envía; se imprime en la consola del servidor.
    return nodemailer.createTransport({ jsonTransport: true });
  }
  const puerto = Number(process.env.EMAIL_PORT || 465);
  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: puerto,
    secure: puerto === 465,
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
  });
}

export async function enviarCorreo({ asunto, texto, html, responderA }) {
  const transporte = crearTransporte();
  const info = await transporte.sendMail({
    from: process.env.EMAIL_FROM || `"Sitio web Ray Volt" <${process.env.EMAIL_USER || "no-reply@rayvolt.local"}>`,
    to: process.env.EMAIL_TO || "informesti@acemaingenieria.com",
    replyTo: responderA,
    subject: asunto,
    text: texto,
    html,
  });
  if (!mailerConfigurado()) {
    console.log("[mailer] Modo de prueba (sin EMAIL_HOST/USER/PASS). Correo que se habría enviado:\n" + info.message);
  }
  return info;
}
