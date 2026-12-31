/**
 * Demo booking confirmation email (the one the person who booked receives).
 * Email-safe HTML: nested tables, inline styles, 680px wide, no flexbox / grid / JavaScript / external CSS.
 * The only <style> block is for the phone layout (under 620px); everything else is inline.
 */

const ASSET_BASE = (process.env.EMAIL_ASSET_BASE || "https://viscommerce.com/email").replace(/\/+$/, "");
const FALLBACK_MEETING_URL = "https://meet.google.com/bzg-ughc-kgq";
const SUPPORT_EMAIL = "info@viscommerce.com";

export type DemoEmailInput = {
  firstName: string;
  demoDate: string; // short, like "Tue, Jan 12"
  demoTime: string; // with time zone, like "9:30 AM EST"
  joinUrl: string; // https only
  year: number;
};

export type DemoEmail = { subject: string; preheader: string; html: string; text: string };

/** Booking fields as they arrive from the form (see BriefingForm.tsx). */
type BookingData = {
  name?: string;
  email?: string;
  date?: string; // dd/mm/yyyy, the visitor's local date
  time?: string; // HH:mm, the visitor's local time
  timeZone?: string; // IANA name of the visitor's time zone
  slotUtc?: string; // ISO instant of the slot
};

const esc = (v: unknown) =>
  String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

/** The real meeting link, https only. Set MEETING_URL to change it; anything that is not https is refused. */
export const getJoinUrl = (): string => {
  const raw = (process.env.MEETING_URL || FALLBACK_MEETING_URL).trim();
  try {
    const u = new URL(raw);
    if (u.protocol === "https:") return u.toString();
  } catch {
    /* fall through */
  }
  throw new Error(`MEETING_URL is not a valid https link: "${raw}"`);
};

const shortTz = (d: Date, tz: string): string => {
  for (const locale of ["en-US", "en-IN"]) {
    const part = new Intl.DateTimeFormat(locale, { timeZone: tz, timeZoneName: "short" })
      .formatToParts(d)
      .find((p) => p.type === "timeZoneName")?.value;
    if (part && !/^(GMT|UTC)[+-]?\d*/.test(part)) return part;
  }
  const off = new Intl.DateTimeFormat("en-US", { timeZone: tz, timeZoneName: "longOffset" })
    .formatToParts(d)
    .find((p) => p.type === "timeZoneName")?.value;
  return (off || tz).replace(/GMT([-+])0(\d)/, "GMT$1$2");
};

/**
 * Date and time in the time zone of the person who booked.
 * Throws when they cannot be worked out, so we never send a broken email.
 */
export const formatDemoWhen = (b: BookingData): { demoDate: string; demoTime: string } => {
  const tz = String(b.timeZone || "").trim();
  let instant: Date | null = null;

  if (b.slotUtc) {
    const d = new Date(b.slotUtc);
    if (!Number.isNaN(d.getTime())) instant = d;
  }
  if (!tz) throw new Error("booking has no time zone");
  new Intl.DateTimeFormat("en-US", { timeZone: tz }); // throws RangeError for an unknown zone

  if (!instant) {
    // No UTC slot: rebuild it from the local dd/mm/yyyy + HH:mm in the visitor's zone.
    const dm = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(String(b.date || "").trim());
    const tm = /^(\d{1,2}):(\d{2})$/.exec(String(b.time || "").trim());
    if (!dm || !tm) throw new Error("booking has no usable date or time");
    const [, dd, mm, yyyy] = dm;
    const wall = Date.UTC(+yyyy, +mm - 1, +dd, +tm[1], +tm[2]);
    let guess = wall;
    for (let i = 0; i < 2; i++) {
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: tz, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric",
      }).formatToParts(new Date(guess));
      const g = (t: string) => +(parts.find((p) => p.type === t)?.value || 0);
      guess += wall - Date.UTC(g("year"), g("month") - 1, g("day"), g("hour"), g("minute"));
    }
    instant = new Date(guess);
  }

  const demoDate = new Intl.DateTimeFormat("en-US", { timeZone: tz, weekday: "short", month: "short", day: "numeric" }).format(instant);
  const clock = new Intl.DateTimeFormat("en-US", { timeZone: tz, hour: "numeric", minute: "2-digit" }).format(instant);
  return { demoDate, demoTime: `${clock} ${shortTz(instant, tz)}` };
};

/** Turns a booking into the values the template needs, or throws if something needed is missing. */
export const buildDemoEmailInput = (b: BookingData, now = new Date()): DemoEmailInput => {
  const first = String(b.name || "").trim().split(/\s+/)[0] || "there";
  const { demoDate, demoTime } = formatDemoWhen(b);
  return { firstName: first, demoDate, demoTime, joinUrl: getJoinUrl(), year: now.getUTCFullYear() };
};

// ---------------------------------------------------------------------------------------------
// template
// ---------------------------------------------------------------------------------------------
const FONT = "'Plus Jakarta Sans',Arial,Helvetica,sans-serif";
const NAVY = "#14213d";
const RED = "#d33828";
const GOLD = "#f2b544";
const GREY = "#5b6475";
const BORDER = "#e3e7ef";

const img = (file: string, w: number, h: number | "auto", alt: string, extra = "") =>
  `<img src="${ASSET_BASE}/${file}" width="${w}" ${h === "auto" ? "" : `height="${h}"`} alt="${esc(alt)}" border="0" style="display:block;border:0;outline:none;text-decoration:none;${h === "auto" ? "height:auto;" : ""}${extra}">`;

const icon = (file: string, size: number, alt = "") => img(file, size, size, alt);

const spacer = (h: number, cls = "") => `<tr><td${cls ? ` class="${cls}"` : ""} height="${h}" style="height:${h}px;font-size:0;line-height:0;">&nbsp;</td></tr>`;

const button = (label: string, href: string, width = "100%") =>
  `<table role="presentation" width="${width}" cellpadding="0" cellspacing="0" border="0" style="width:${width};"><tr><td align="center" bgcolor="${RED}" style="background-color:${RED};border-radius:10px;"><a href="${esc(href)}" target="_blank" style="display:block;padding:18px 24px;font-family:${FONT};font-size:17px;line-height:22px;font-weight:700;color:#ffffff;text-decoration:none;border-radius:10px;">${label}</a></td></tr></table>`;

const h2 = (l1: string, l2 = "", color = NAVY, accent = NAVY, size = 35) =>
  `<h2 class="h2" style="margin:0;font-family:${FONT};font-size:${size}px;line-height:${size === 35 ? 42 : 48}px;font-weight:700;letter-spacing:-0.5px;color:${color};">${l1}${l2 ? `<br><span style="color:${accent};">${l2}</span>` : ""}</h2>`;

export const renderDemoEmail = (d: DemoEmailInput): DemoEmail => {
  const first = esc(d.firstName);
  const date = esc(d.demoDate);
  const time = esc(d.demoTime);
  const join = d.joinUrl;
  const year = esc(d.year);
  const subject = `Your demo is confirmed: ${d.demoDate}, ${d.demoTime}`;
  const preheader = "See it lit before it's built. We've saved 30 minutes for you.";

  // --- 1. hero -------------------------------------------------------------------------------
  const hero = `
<tr><td bgcolor="#5b452e" class="px" style="background-color:#5b452e;background-image:radial-gradient(70% 75% at 100% 0,rgba(242,181,68,.66),rgba(242,181,68,0) 75%),linear-gradient(180deg,#1e1610 0%,#745638 100%);padding:28px 40px 44px 40px;" align="center">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
    <td align="left" valign="middle">${img("logo-white.png", 172, 48, "VisCommerce")}</td>
    <td align="right" valign="middle" style="font-family:${FONT};font-size:14px;line-height:20px;color:#ffffff;">Spaces365&trade;</td>
  </tr></table>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${spacer(44)}</table>
  <table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center"><tr>
    <td bgcolor="#4a3d33" style="background-color:#4a3d33;border-radius:999px;padding:9px 18px 9px 14px;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
        <td valign="middle" style="padding-right:8px;">${icon("check.png", 16, "")}</td>
        <td valign="middle" style="font-family:${FONT};font-size:14px;line-height:20px;font-weight:600;color:#ffffff;">Your demo is confirmed</td>
      </tr></table>
    </td>
  </tr></table>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${spacer(24)}</table>
  <h1 class="h1" style="margin:0;font-family:${FONT};font-size:60px;line-height:66px;font-weight:800;letter-spacing:-1.5px;color:#ffffff;text-align:center;">See it <span style="color:${GOLD};">lit</span><br>before it&rsquo;s built.</h1>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${spacer(20)}</table>
  <p style="margin:0;font-family:${FONT};font-size:18px;line-height:28px;color:#f3e9dc;text-align:center;">Hi ${first}, we&rsquo;ve saved 30 minutes for you.</p>
</td></tr>
<tr><td style="padding:0;font-size:0;line-height:0;">${img("hero.jpg", 680, "auto", "A lit three-ring chandelier", "width:100%;max-width:680px;")}</td></tr>`;

  // --- 2. booking card -----------------------------------------------------------------------
  const detail = (ic: string, label: string, value: string) =>
    `<td width="33%" valign="top" style="padding:0 4px;"><table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"><tr><td>${icon(ic, 24, "")}</td></tr>
      <tr><td height="10" style="height:10px;font-size:0;line-height:0;">&nbsp;</td></tr>
      <tr><td style="font-family:${FONT};font-size:12px;line-height:16px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:${GREY};">${label}</td></tr>
      <tr><td height="4" style="height:4px;font-size:0;line-height:0;">&nbsp;</td></tr>
      <tr><td class="dv" style="font-family:${FONT};font-size:17px;line-height:24px;font-weight:700;color:${NAVY};">${value}</td></tr></table></td>`;
  const card = `
<tr><td class="px48" style="padding:0 48px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#ffffff" style="background-color:#ffffff;border:1px solid ${BORDER};border-radius:20px;box-shadow:0 18px 50px rgba(20,33,61,.12);"><tr><td class="pc" style="padding:34px 32px 30px 32px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
      ${detail("calendar.png", "Date", date)}${detail("clock.png", "Time", time)}${detail("video.png", "Length", "30 minutes")}
    </tr></table>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${spacer(28)}<tr><td>${button("Join the demo &rarr;", join)}</td></tr>${spacer(16)}
      <tr><td align="center" style="font-family:${FONT};font-size:14px;line-height:22px;color:${GREY};">Need a different time? Just reply to this email.</td></tr></table>
  </td></tr></table>
</td></tr>`;

  // --- 3. what we'll do ----------------------------------------------------------------------
  const step = (n: string, title: string, text: string, last = false) =>
    `<tr><td style="padding:22px 0;${last ? "" : `border-bottom:1px solid ${BORDER};`}">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
        <td width="96" valign="top" style="width:96px;"><span style="font-family:${FONT};font-size:48px;line-height:48px;font-weight:800;letter-spacing:-1px;color:${NAVY};">${n}</span><span style="font-family:${FONT};font-size:14px;line-height:20px;font-weight:600;color:${GREY};">&nbsp;min</span></td>
        <td valign="top"><div style="font-family:${FONT};font-size:20px;line-height:28px;font-weight:700;color:${NAVY};">${title}</div><div style="padding-top:4px;font-family:${FONT};font-size:16px;line-height:25px;color:${GREY};">${text}</div></td>
      </tr></table></td></tr>`;
  const together = `
<tr><td class="px48" style="padding:0 48px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
    <tr><td style="padding-bottom:14px;">${h2("What we&rsquo;ll do together")}</td></tr>
    ${step("15", "See it lit", "Move a fixture, change the color temperature and watch the room respond.")}
    ${step("10", "Choose your fixtures", "Pick 1&ndash;3 SKUs for your free Proof Twin.")}
    ${step("5", "Agree what&rsquo;s next", "Settle the pilot scope and the next date.", true)}
  </table>
</td></tr>`;

  // --- 4. free proof -------------------------------------------------------------------------
  const fact = (big: string, label: string) =>
    `<td class="stack" width="33%" valign="top" style="padding:0 6px 16px 0;"><div style="font-family:${FONT};font-size:46px;line-height:50px;font-weight:800;letter-spacing:-1px;color:${NAVY};">${big}</div><div style="padding-top:4px;font-family:${FONT};font-size:15px;line-height:22px;color:${GREY};">${label}</div></td>`;
  const ready = (ic: string, title: string, text: string, tag = false, last = false) =>
    `<tr><td style="padding:14px 0;${last ? "" : `border-bottom:1px solid ${BORDER};`}"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
      <td width="36" valign="top" style="width:36px;padding-top:2px;">${icon(ic, 22, "")}</td>
      <td valign="top"><div style="font-family:${FONT};font-size:16px;line-height:24px;font-weight:700;color:${NAVY};">${title}${tag ? ` <span style="display:inline-block;margin-left:6px;padding:2px 9px;border-radius:999px;background-color:${RED};font-size:11px;line-height:16px;font-weight:700;letter-spacing:.4px;color:#ffffff;vertical-align:1px;">Required</span>` : ""}</div><div style="font-family:${FONT};font-size:15px;line-height:23px;color:${GREY};">${text}</div></td>
    </tr></table></td></tr>`;
  const proof = `
<tr><td class="px24" style="padding:0 24px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#fbf3e6" style="background-color:#fbf3e6;background-image:radial-gradient(70% 75% at 100% 0,rgba(253,230,212,1),rgba(253,230,212,0) 75%);border-radius:28px;"><tr><td class="pp" style="padding:48px 40px 44px 40px;">
    ${h2("Your fixtures, lit.", "At no charge.")}
    <p style="margin:16px 0 0 0;font-family:${FONT};font-size:16px;line-height:25px;color:${GREY};">After the demo, we build digital twins of your own fixtures and send them back lit in a room.</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${spacer(28)}</table>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#ffffff" style="background-color:#ffffff;border-radius:18px;"><tr><td style="padding:14px 14px 16px 14px;">
      ${img("cad-to-twin.jpg", 580, "auto", "A wireframe CAD model of a three-ring chandelier next to the finished digital twin", "width:100%;max-width:580px;border-radius:12px;")}
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
        <td width="50%" align="center" style="padding-top:12px;font-family:${FONT};font-size:14px;line-height:20px;font-weight:600;color:${GREY};">Your CAD file</td>
        <td width="50%" align="center" style="padding-top:12px;font-family:${FONT};font-size:14px;line-height:20px;font-weight:600;color:${GREY};">Your digital twin</td>
      </tr></table>
    </td></tr></table>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${spacer(32)}</table>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
      ${fact("5&ndash;7", "business days, once we have your CAD files")}${fact("1&ndash;3", "SKUs, chosen by you in the demo")}${fact("1", "residential sample room, fully lit")}
    </tr></table>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${spacer(32)}</table>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#ffffff" style="background-color:#ffffff;border-radius:18px;"><tr><td style="padding:22px 24px 10px 24px;">
      <div style="font-family:${FONT};font-size:18px;line-height:26px;font-weight:700;color:${NAVY};padding-bottom:6px;">What to have ready</div>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
        ${ready("compass.png", "CAD files", "One 3D model for each fixture you choose.", true)}
        ${ready("lightbulb.png", "IES files", "So the light lands the way it really does.")}
        ${ready("image.png", "Specs and photos", "Dimensions, materials and finishes.")}
        ${ready("armchair.png", "A room", "Photos or CAD, or use one of our templates.", false, true)}
      </table>
    </td></tr></table>
    <p style="margin:20px 0 0 0;font-family:${FONT};font-size:13px;line-height:20px;color:${GREY};">The 5&ndash;7 business days start when your CAD files arrive. The no-charge proof is for qualified lighting manufacturers.</p>
  </td></tr></table>
</td></tr>`;

  // --- 5. your light data --------------------------------------------------------------------
  const benefit = (ic: string, title: string, text: string) =>
    `<td class="stack" width="33%" valign="top" style="padding:0 10px 0 0;"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td width="56" height="56" align="center" valign="middle" bgcolor="#fde6d4" style="width:56px;height:56px;background-color:#fde6d4;border-radius:16px;">${icon(ic, 24, "")}</td></tr></table>
      <div style="padding-top:16px;font-family:${FONT};font-size:19px;line-height:26px;font-weight:700;color:${NAVY};">${title}</div><div style="padding:4px 0 18px 0;font-family:${FONT};font-size:15px;line-height:23px;color:${GREY};">${text}</div></td>`;
  const data = `
<tr><td class="px48" style="padding:0 48px;">
  ${h2("Your light data.", "Their confidence.", NAVY, RED)}
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${spacer(30)}<tr>
    ${benefit("trophy.png", "Win more specs", "Show what is lost if your fixture is swapped.")}${benefit("zap.png", "Faster approvals", "One visual proof for every decision-maker.")}${benefit("banknote.png", "Cut sample costs", "Review digitally first, ship samples last.")}
  </tr></table>
</td></tr>`;

  // --- 6. every space ------------------------------------------------------------------------
  const space = (file: string, alt: string, title: string, text: string, pad: string) =>
    `<td class="stack" width="50%" valign="top" style="${pad}">${img(file, 292, "auto", alt, "width:100%;max-width:292px;border-radius:18px;").replace("<img ","<img class=\"fwimg\" ")}<div style="padding-top:14px;font-family:${FONT};font-size:18px;line-height:26px;font-weight:700;color:${NAVY};">${title}</div><div style="padding:2px 0 20px 0;font-family:${FONT};font-size:15px;line-height:23px;color:${GREY};">${text}</div></td>`;
  const spaces = `
<tr><td class="px48" style="padding:0 48px;">
  ${h2("Every space, lit before", "it&rsquo;s installed.")}
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${spacer(28)}<tr>
    ${space("residential.jpg", "A bedroom lit by a crystal chandelier, wall lights and bedside lamps", "Residential new construction", "Sell the room, not the fixture.", "padding:0 12px 0 0;")}
    ${space("commercial.jpg", "An open-plan office lit by track lights, linear pendants and desk lamps", "Commercial retrofit", "See the upgrade before work begins.", "padding:0 0 0 12px;")}
  </tr></table>
</td></tr>`;

  // --- 7. trust row --------------------------------------------------------------------------
  const trust = (ic: string, label: string) =>
    `<td class="stack" width="33%" align="center" valign="middle" style="padding:6px 4px;"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td valign="middle" style="padding-right:10px;">${icon(ic, 22, "")}</td><td valign="middle" style="font-family:${FONT};font-size:15px;line-height:22px;font-weight:600;color:${NAVY};">${label}</td></tr></table></td>`;
  const trustRow = `
<tr><td class="px48" style="padding:0 48px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top:1px solid ${BORDER};border-bottom:1px solid ${BORDER};"><tr><td style="padding:22px 0;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
    ${trust("shield-check.png", "NDA before any file")}${trust("box.png", "You own your twins")}${trust("app-window.png", "Runs in a browser")}
  </tr></table></td></tr></table>
</td></tr>`;

  // --- 8. closing ----------------------------------------------------------------------------
  const closing = `
<tr><td class="px24" style="padding:0 24px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${NAVY}" style="background-color:${NAVY};background-image:radial-gradient(70% 75% at 100% 0,rgba(242,181,68,.5),rgba(242,181,68,0) 75%);border-radius:28px;"><tr><td class="pp" align="center" style="padding:56px 40px 52px 40px;">
    <h2 class="h2c" style="margin:0;font-family:${FONT};font-size:42px;line-height:50px;font-weight:700;letter-spacing:-.8px;color:#ffffff;text-align:center;">The lights come on<br><span style="color:${GOLD};">${date}.</span></h2>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${spacer(30)}</table>
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center"><tr><td width="300" style="width:300px;" class="btnw">${button("Join the demo &rarr;", join, "100%")}</td></tr></table>
    <p style="margin:24px 0 0 0;font-family:${FONT};font-size:15px;line-height:24px;color:#c9d0de;text-align:center;">Questions before we meet? <a href="mailto:${SUPPORT_EMAIL}" style="color:#ffffff;font-weight:600;text-decoration:underline;">${SUPPORT_EMAIL}</a></p>
  </td></tr></table>
</td></tr>`;

  // --- 9. footer -----------------------------------------------------------------------------
  const social = (file: string, href: string, label: string) =>
    `<td style="padding-right:14px;"><a href="${href}" target="_blank" style="text-decoration:none;">${img(file, 22, 22, label)}</a></td>`;
  const footer = `
<tr><td bgcolor="#f4f6fa" class="px" style="background-color:#f4f6fa;padding:40px 48px 44px 48px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
    <td class="stack" valign="top" style="padding-right:16px;">${img("logo-dark.png", 172, 48, "VisCommerce")}
      <div style="padding-top:14px;font-family:${FONT};font-size:14px;line-height:22px;color:${GREY};">2108 N St STE 200, Sacramento, California 95816, USA</div>
      <div style="padding-top:6px;font-family:${FONT};font-size:14px;line-height:22px;color:${GREY};">&copy; ${year} VisCommerce</div></td>
    <td class="stack" valign="top" align="right"><table role="presentation" cellpadding="0" cellspacing="0" border="0" class="soc"><tr>
      ${social("linkedin.png", "https://www.linkedin.com/company/viscommerce-in/about/", "LinkedIn")}${social("youtube.png", "https://www.youtube.com/@viscommerce6098", "YouTube")}${social("whatsapp.png", "https://wa.me/919885663163", "WhatsApp")}
    </tr></table></td>
  </tr></table>
</td></tr>`;

  const html = `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="x-apple-disable-message-reformatting">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>${esc(subject)}</title>
<!--[if mso]><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml><![endif]-->
<style>
body,table,td,a{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;}
table,td{mso-table-lspace:0pt;mso-table-rspace:0pt;}
img{-ms-interpolation-mode:bicubic;}
@media only screen and (max-width:620px){
  .px{padding-left:20px !important;padding-right:20px !important;}
  .px48,.px24{padding-left:20px !important;padding-right:20px !important;}
  .pc{padding:26px 18px 24px 18px !important;}
  .pp{padding:36px 22px 34px 22px !important;}
  .h1{font-size:42px !important;line-height:48px !important;letter-spacing:-1px !important;}
  .h2{font-size:28px !important;line-height:34px !important;}
  .h2c{font-size:32px !important;line-height:40px !important;}
  .stack{display:block !important;width:100% !important;padding-left:0 !important;padding-right:0 !important;}
  .dv{font-size:14px !important;line-height:20px !important;}
  .sp{height:56px !important;}
  .btnw{width:100% !important;}
  .soc{margin:18px 0 0 0 !important;}
  td.stack{text-align:left !important;}
  img.fwimg{max-width:100% !important;}
}
</style>
</head>
<body style="margin:0;padding:0;background-color:#ffffff;">
<div style="display:none;font-size:1px;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;mso-hide:all;">${esc(preheader)}&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#ffffff" style="background-color:#ffffff;"><tr><td align="center" style="padding:0;">
<!--[if mso]><table role="presentation" width="680" align="center" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
<table role="presentation" width="680" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:680px;margin:0 auto;">
${hero}
${spacer(0)}
${card}
${spacer(88, "sp")}
${together}
${spacer(88, "sp")}
${proof}
${spacer(88, "sp")}
${data}
${spacer(88, "sp")}
${spaces}
${spacer(40, "sp")}
${trustRow}
${spacer(88, "sp")}
${closing}
${spacer(88, "sp")}
${footer}
</table>
<!--[if mso]></td></tr></table><![endif]-->
</td></tr></table>
</body>
</html>`;

  const text = [
    "Your demo is confirmed",
    "",
    `Hi ${d.firstName}, we've saved 30 minutes for you.`,
    "",
    `Date:   ${d.demoDate}`,
    `Time:   ${d.demoTime}`,
    "Length: 30 minutes",
    "",
    `Join the demo: ${join}`,
    "Need a different time? Just reply to this email.",
    "",
    "WHAT WE'LL DO TOGETHER",
    "15 min  See it lit: move a fixture, change the color temperature and watch the room respond.",
    "10 min  Choose your fixtures: pick 1-3 SKUs for your free Proof Twin.",
    " 5 min  Agree what's next: settle the pilot scope and the next date.",
    "",
    "YOUR FIXTURES, LIT. AT NO CHARGE.",
    "After the demo, we build digital twins of your own fixtures and send them back lit in a room.",
    "- 5-7 business days, once we have your CAD files",
    "- 1-3 SKUs, chosen by you in the demo",
    "- 1 residential sample room, fully lit",
    "",
    "What to have ready:",
    "- CAD files (required): one 3D model for each fixture you choose.",
    "- IES files: so the light lands the way it really does.",
    "- Specs and photos: dimensions, materials and finishes.",
    "- A room: photos or CAD, or use one of our templates.",
    "The 5-7 business days start when your CAD files arrive. The no-charge proof is for qualified lighting manufacturers.",
    "",
    "NDA before any file. You own your twins. Runs in a browser.",
    "",
    `The lights come on ${d.demoDate}.`,
    `Join the demo: ${join}`,
    `Questions before we meet? ${SUPPORT_EMAIL}`,
    "",
    "VisCommerce, 2108 N St STE 200, Sacramento, California 95816, USA",
    `(c) ${d.year} VisCommerce`,
    "LinkedIn: https://www.linkedin.com/company/viscommerce-in/about/",
    "YouTube: https://www.youtube.com/@viscommerce6098",
    "WhatsApp: https://wa.me/919885663163",
  ].join("\n");

  return { subject, preheader, html, text };
};
