import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { buildAdminEmailHtml, buildConfirmationEmailHtml } from "@/lib/email-templates";

const resend = new Resend(process.env.RESEND_API_KEY);

const TO = process.env.CONTACT_EMAIL_TO ?? "info@hijamamassage.se";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { firstName, lastName, email, phone, message } = body as {
      firstName?: string;
      lastName?: string;
      email?: string;
      phone?: string;
      message?: string;
    };

    if (!firstName || !lastName || !email || !message) {
      return NextResponse.json(
        { error: "Obligatoriska fält saknas." },
        { status: 400 }
      );
    }

    const data = { firstName, lastName, email, phone: phone ?? "", message };

    const [adminResult, confirmResult] = await Promise.allSettled([
      resend.emails.send({
        from: "Hijama Massage <noreply@hijamamassage.se>",
        to: [TO],
        replyTo: email,
        subject: `Nytt kontaktmeddelande från ${firstName} ${lastName}`,
        html: buildAdminEmailHtml(data),
      }),
      resend.emails.send({
        from: "Hijama Massage <noreply@hijamamassage.se>",
        to: [email],
        subject: "Tack för ditt meddelande – vi hör av oss snart!",
        html: buildConfirmationEmailHtml(data),
      }),
    ]);

    if (adminResult.status === "rejected") {
      console.error("Admin email failed:", adminResult.reason);
      return NextResponse.json(
        { error: "Kunde inte skicka meddelandet. Försök igen senare." },
        { status: 500 }
      );
    }

    if (confirmResult.status === "rejected") {
      console.warn("Confirmation email failed:", confirmResult.reason);
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact route error:", err);
    return NextResponse.json(
      { error: "Oväntat fel. Försök igen senare." },
      { status: 500 }
    );
  }
}
