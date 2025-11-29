import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
    const body = await req.json();

    const { name, email, phone, service, message } = body;

    try {
        await resend.emails.send({
            from: "Daniel Website <onboarding@resend.dev>",
            to: "danielmoyaedits@gmail.com",
            subject: "Nuevo mensaje desde tu portfolio Web",
            html: `
  <div style="font-family: 'Arial', sans-serif; background: #f5f5f7; padding: 40px;">
    <div style="
      max-width: 600px;
      margin: 0 auto;
      background: #ffffff;
      border-radius: 14px;
      padding: 40px;
      border: 1px solid #e5e5e5;
      box-shadow: 0 6px 25px rgba(0,0,0,0.08);
    ">

      <!-- TITLE -->
      <h2 style="
        margin: 0 0 20px 0;
        font-size: 26px;
        font-weight: 800;
        color: #111;
      ">
        Nuevo mensaje del formulario ✨
      </h2>

      <p style="font-size: 15px; color: #555; margin-bottom: 30px;">
        Recibiste un nuevo mensaje desde tu página web. Aquí tienes todos los detalles:
      </p>

      <!-- INFO BLOCK -->
      <table style="width: 100%; border-collapse: collapse;">
        <tr>
          <td style="padding: 10px 0; width: 120px; font-weight: bold;">Nombre:</td>
          <td style="padding: 10px 0; color: #333;">${name}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; font-weight: bold;">Email:</td>
          <td style="padding: 10px 0;">
            <a href="mailto:${email}" style="color: #0066ff; text-decoration: none;">${email}</a>
          </td>
        </tr>
        <tr>
          <td style="padding: 10px 0; font-weight: bold;">Teléfono:</td>
          <td style="padding: 10px 0; color: #333;">${phone || "No proporcionado"}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; font-weight: bold;">Servicio:</td>
          <td style="padding: 10px 0; color: #333;">${service}</td>
        </tr>
      </table>

      <!-- MESSAGE BOX -->
      <div style="
        margin-top: 25px;
        padding: 18px 22px;
        background: #f0f4ff;
        border-left: 4px solid #0066ff;
        border-radius: 8px;
      ">
        <p style="margin: 0; font-size: 15px; color: #333; line-height: 1.6;">
          ${message}
        </p>
      </div>

      <!-- BUTTON -->
      <div style="margin-top: 35px; text-align: center;">
        <a href="mailto:${email}" style="
          display: inline-block;
          padding: 12px 20px;
          background: #111;
          color: white;
          font-weight: bold;
          text-decoration: none;
          border-radius: 8px;
          letter-spacing: .3px;
        ">
          Responder al cliente
        </a>
      </div>

      <!-- FOOTER -->
      <div style="margin-top: 40px; text-align: center; color: #888; font-size: 13px;">
        <p style="margin: 0;">Este mensaje fue generado automáticamente desde tu sitio web.</p>
        <p style="margin: 5px 0 0 0;">© ${new Date().getFullYear()} Daniel • Editor Profesional</p>
      </div>

    </div>
  </div>
`,

        });

        return Response.json({ success: true });
    } catch (error) {
        console.error(error);
        return Response.json({ success: false }, { status: 500 });
    }
}
