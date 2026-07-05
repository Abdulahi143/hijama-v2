interface ContactEmailData {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  message: string;
}

const GOLD = "#C9A96E";
const CHARCOAL = "#1C1C1E";
const CREAM = "#FAF8F5";
const DARK_TEXT = "#2D2D2D";
const MUTED = "#888888";
const BORDER = "#E8E4DF";

/** Admin notification — sent to the business */
export function buildAdminEmailHtml(data: ContactEmailData): string {
  const { firstName, lastName, email, phone, message } = data;
  const fullName = `${firstName} ${lastName}`;
  const year = new Date().getFullYear();

  return `<!DOCTYPE html>
<html lang="sv">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Nytt kontaktmeddelande – Hijama Massage</title>
</head>
<body style="margin:0;padding:0;background-color:#F0EDE8;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;">
  <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background-color:#F0EDE8;padding:40px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" cellpadding="0" cellspacing="0" width="600" style="max-width:600px;width:100%;">

          <!-- HEADER -->
          <tr>
            <td style="background-color:${CHARCOAL};border-radius:16px 16px 0 0;padding:40px 48px 32px;text-align:center;">
              <div style="display:inline-block;margin-bottom:4px;">
                <span style="font-family:Georgia,'Times New Roman',serif;font-size:28px;font-weight:600;color:#FFFFFF;letter-spacing:1px;">
                  Hijama Massage
                </span>
              </div>
              <br/>
              <span style="font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-size:10px;font-weight:500;color:${GOLD};letter-spacing:4px;text-transform:uppercase;">
                Premium Wellness
              </span>
              <!-- Gold divider -->
              <div style="margin:24px auto 0;height:1px;background:linear-gradient(90deg,transparent,${GOLD},transparent);width:200px;"></div>
            </td>
          </tr>

          <!-- BODY -->
          <tr>
            <td style="background-color:#FFFFFF;padding:48px 48px 40px;">

              <!-- Tag -->
              <div style="display:inline-block;background-color:#FBF6EE;border:1px solid ${GOLD};border-radius:100px;padding:5px 14px;margin-bottom:24px;">
                <span style="font-size:11px;font-weight:600;color:${GOLD};letter-spacing:2px;text-transform:uppercase;">
                  Nytt Meddelande
                </span>
              </div>

              <h1 style="margin:0 0 8px;font-family:Georgia,'Times New Roman',serif;font-size:26px;font-weight:400;color:${DARK_TEXT};line-height:1.3;">
                Du har fått ett nytt<br/>
                <em style="font-style:italic;color:${GOLD};">kontaktmeddelande</em>
              </h1>
              <p style="margin:0 0 32px;font-size:14px;color:${MUTED};line-height:1.6;">
                En klient har skickat ett meddelande via kontaktformuläret på hijamamassage.se.
              </p>

              <!-- Divider -->
              <div style="height:1px;background-color:${BORDER};margin-bottom:28px;"></div>

              <!-- Sender details -->
              <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom:28px;">
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid ${BORDER};">
                    <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
                      <tr>
                        <td width="130" style="font-size:11px;font-weight:600;color:${MUTED};letter-spacing:1.5px;text-transform:uppercase;padding-right:16px;">
                          Namn
                        </td>
                        <td style="font-size:15px;color:${DARK_TEXT};font-weight:500;">
                          ${escapeHtml(fullName)}
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid ${BORDER};">
                    <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
                      <tr>
                        <td width="130" style="font-size:11px;font-weight:600;color:${MUTED};letter-spacing:1.5px;text-transform:uppercase;padding-right:16px;">
                          E-post
                        </td>
                        <td style="font-size:15px;">
                          <a href="mailto:${escapeHtml(email)}" style="color:${GOLD};text-decoration:none;font-weight:500;">
                            ${escapeHtml(email)}
                          </a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                ${phone ? `
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid ${BORDER};">
                    <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
                      <tr>
                        <td width="130" style="font-size:11px;font-weight:600;color:${MUTED};letter-spacing:1.5px;text-transform:uppercase;padding-right:16px;">
                          Telefon
                        </td>
                        <td style="font-size:15px;">
                          <a href="tel:${escapeHtml(phone)}" style="color:${GOLD};text-decoration:none;font-weight:500;">
                            ${escapeHtml(phone)}
                          </a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>` : ""}
              </table>

              <!-- Message box -->
              <div style="background-color:${CREAM};border-left:3px solid ${GOLD};border-radius:0 8px 8px 0;padding:20px 24px;margin-bottom:36px;">
                <p style="margin:0 0 8px;font-size:11px;font-weight:600;color:${MUTED};letter-spacing:1.5px;text-transform:uppercase;">
                  Meddelande
                </p>
                <p style="margin:0;font-size:15px;color:${DARK_TEXT};line-height:1.7;white-space:pre-wrap;">
                  ${escapeHtml(message)}
                </p>
              </div>

              <!-- Reply CTA -->
              <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td align="center">
                    <a href="mailto:${escapeHtml(email)}?subject=Re: Ditt meddelande till Hijama Massage"
                       style="display:inline-block;background-color:${CHARCOAL};color:#FFFFFF;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-size:14px;font-weight:600;letter-spacing:1px;text-decoration:none;padding:14px 40px;border-radius:100px;border:none;">
                      Svara på Meddelandet
                    </a>
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <!-- FOOTER -->
          <tr>
            <td style="background-color:${CHARCOAL};border-radius:0 0 16px 16px;padding:28px 48px;text-align:center;">
              <p style="margin:0 0 4px;font-size:12px;color:#AAAAAA;line-height:1.6;">
                © ${year} Hijama Massage SE &nbsp;·&nbsp; Alla rättigheter förbehållna
              </p>
              <p style="margin:0;font-size:11px;color:#666666;">
                Designad av&nbsp;
                <a href="https://shakurjr.smidify.se" style="color:${GOLD};text-decoration:none;">
                  Shakur Jr
                </a>
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

/** Auto-reply confirmation — sent to the person who contacted */
export function buildConfirmationEmailHtml(data: ContactEmailData): string {
  const { firstName } = data;
  const year = new Date().getFullYear();

  return `<!DOCTYPE html>
<html lang="sv">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Tack för ditt meddelande – Hijama Massage</title>
</head>
<body style="margin:0;padding:0;background-color:#F0EDE8;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;">
  <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background-color:#F0EDE8;padding:40px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" cellpadding="0" cellspacing="0" width="600" style="max-width:600px;width:100%;">

          <!-- HEADER -->
          <tr>
            <td style="background-color:${CHARCOAL};border-radius:16px 16px 0 0;padding:40px 48px 32px;text-align:center;">
              <span style="font-family:Georgia,'Times New Roman',serif;font-size:28px;font-weight:600;color:#FFFFFF;letter-spacing:1px;">
                Hijama Massage
              </span>
              <br/>
              <span style="font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-size:10px;font-weight:500;color:${GOLD};letter-spacing:4px;text-transform:uppercase;">
                Premium Wellness
              </span>
              <div style="margin:24px auto 0;height:1px;background:linear-gradient(90deg,transparent,${GOLD},transparent);width:200px;"></div>
            </td>
          </tr>

          <!-- HERO BAND -->
          <tr>
            <td style="background:linear-gradient(135deg,#2A2A2A 0%,${CHARCOAL} 100%);padding:32px 48px;text-align:center;">
              <div style="display:inline-block;width:56px;height:56px;background-color:rgba(201,169,110,0.15);border-radius:50%;border:1px solid ${GOLD};line-height:56px;font-size:24px;margin-bottom:16px;">
                ✓
              </div>
              <h2 style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:22px;font-weight:400;color:#FFFFFF;letter-spacing:0.5px;">
                Tack, ${escapeHtml(firstName)}!
              </h2>
              <p style="margin:8px 0 0;font-size:13px;color:#AAAAAA;">
                Ditt meddelande har tagits emot
              </p>
            </td>
          </tr>

          <!-- BODY -->
          <tr>
            <td style="background-color:#FFFFFF;padding:48px 48px 40px;">

              <p style="margin:0 0 20px;font-size:15px;color:${DARK_TEXT};line-height:1.7;">
                Hej <strong>${escapeHtml(firstName)}</strong>,
              </p>
              <p style="margin:0 0 20px;font-size:15px;color:${DARK_TEXT};line-height:1.7;">
                Tack för att du kontaktade oss! Vi har tagit emot ditt meddelande och en av våra terapeuter
                kommer att återkomma till dig inom <strong style="color:${CHARCOAL};">24 timmar</strong>.
              </p>
              <p style="margin:0 0 32px;font-size:15px;color:${DARK_TEXT};line-height:1.7;">
                Medan du väntar är du välkommen att utforska våra behandlingar eller läsa mer om oss på vår webbplats.
              </p>

              <!-- Divider -->
              <div style="height:1px;background-color:${BORDER};margin-bottom:32px;"></div>

              <!-- Info cards -->
              <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom:36px;">
                <tr>
                  <td width="50%" style="padding-right:8px;vertical-align:top;">
                    <div style="background-color:${CREAM};border-radius:12px;padding:20px;text-align:center;">
                      <div style="font-size:20px;margin-bottom:8px;">📞</div>
                      <p style="margin:0 0 4px;font-size:11px;font-weight:600;color:${MUTED};letter-spacing:1.5px;text-transform:uppercase;">Telefon</p>
                      <a href="tel:+46123456789" style="font-size:13px;color:${GOLD};text-decoration:none;font-weight:500;">+46 123 456 789</a>
                    </div>
                  </td>
                  <td width="50%" style="padding-left:8px;vertical-align:top;">
                    <div style="background-color:${CREAM};border-radius:12px;padding:20px;text-align:center;">
                      <div style="font-size:20px;margin-bottom:8px;">🕐</div>
                      <p style="margin:0 0 4px;font-size:11px;font-weight:600;color:${MUTED};letter-spacing:1.5px;text-transform:uppercase;">Öppettider</p>
                      <p style="margin:0;font-size:13px;color:${DARK_TEXT};font-weight:500;line-height:1.5;">Mån–Fre 09–20<br/>Lör 10–17</p>
                    </div>
                  </td>
                </tr>
              </table>

              <!-- CTA -->
              <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td align="center">
                    <a href="https://www.hijamamassage.se/services"
                       style="display:inline-block;background-color:${GOLD};color:${CHARCOAL};font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-size:14px;font-weight:700;letter-spacing:1px;text-decoration:none;padding:14px 40px;border-radius:100px;">
                      Utforska Våra Behandlingar
                    </a>
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <!-- FOOTER -->
          <tr>
            <td style="background-color:${CHARCOAL};border-radius:0 0 16px 16px;padding:28px 48px;text-align:center;">
              <p style="margin:0 0 4px;font-size:12px;color:#AAAAAA;line-height:1.6;">
                © ${year} Hijama Massage SE &nbsp;·&nbsp; Alla rättigheter förbehållna
              </p>
              <p style="margin:0;font-size:11px;color:#666666;">
                Designad av&nbsp;
                <a href="https://shakurjr.smidify.se" style="color:${GOLD};text-decoration:none;">
                  Shakur Jr
                </a>
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
