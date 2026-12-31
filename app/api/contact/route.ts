import { Resend } from "resend";

const TO = "vignaudanna87520@gmail.com";

export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json() as {
      name: string; email: string; message: string;
    };

    if (!name || !email || !message) {
      return Response.json({ error: "Champs manquants" }, { status: 400 });
    }

    if (!process.env.RESEND_API_KEY) {
      console.log("[contact form — pas de clé Resend]", { name, email, message });
      return Response.json({ ok: true });
    }

    const resend = new Resend(process.env.RESEND_API_KEY);
    await resend.emails.send({
      from: "Portfolio <onboarding@resend.dev>",
      to:   TO,
      replyTo: email,
      subject: `✉️ Nouveau message de ${name}`,
      text: `Nom : ${name}\nEmail : ${email}\n\n${message}`,
    });

    return Response.json({ ok: true });
  } catch (err) {
    console.error("[contact]", err);
    return Response.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
