import { SESv2Client, SendEmailCommand } from "@aws-sdk/client-sesv2";
import { buildDemoEmailInput, renderDemoEmail } from "./emails/demoConfirmation";

// ---------------------------------------------------------------------------
// Amazon SES configuration
// Fill in the access key / secret (or set them in the environment).
// The FROM address must be a verified identity in SES for the chosen region.
// ---------------------------------------------------------------------------
const SES_REGION = process.env.AWS_SES_REGION || "ap-south-1";
const SES_ACCESS_KEY_ID = process.env.AWS_SES_ACCESS_KEY_ID || "";
const SES_SECRET_ACCESS_KEY = process.env.AWS_SES_SECRET_ACCESS_KEY || "";
const MAIL_FROM = process.env.MAIL_FROM || "VisCommerce <info@viscommerce.com>";

// If keys are provided, use them. Otherwise fall back to the AWS default
// credential chain (env vars, ~/.aws, or the EC2 instance's IAM role).
const sesClient = new SESv2Client({
  region: SES_REGION,
  ...(SES_ACCESS_KEY_ID && SES_SECRET_ACCESS_KEY
    ? {
        credentials: {
          accessKeyId: SES_ACCESS_KEY_ID,
          secretAccessKey: SES_SECRET_ACCESS_KEY,
        },
      }
    : {}),
});

type MailOptions = {
  from?: string;
  to: string[];
  subject: string;
  html: string;
  text?: string;
  replyTo?: string[];
};

const sendMail = async ({ from = MAIL_FROM, to, subject, html, text, replyTo }: MailOptions) => {
  return sesClient.send(
    new SendEmailCommand({
      FromEmailAddress: from,
      Destination: { ToAddresses: to },
      ...(replyTo?.length ? { ReplyToAddresses: replyTo } : {}),
      Content: {
        Simple: {
          Subject: { Data: subject, Charset: "UTF-8" },
          Body: {
            Html: { Data: html, Charset: "UTF-8" },
            ...(text ? { Text: { Data: text, Charset: "UTF-8" } } : {}),
          },
        },
      },
    })
  );
};

// mail to send to the acknoledge and notifiers in the book demo feature
export const sendBookADemoMail_Template = async (data: any): Promise<{ success: boolean }> => {
  // sending mail to the internel team
  try {
    const formattedTimeAndZone = formatTimeAndZone(data?.date, data?.time, data?.timeZone);
    const sendOfficialMail = sendMail(
      {
        from: MAIL_FROM,
        to: ["rktumuluri63@gmail.com", "rk@viscommerce.com", "aditya.tumuluri@gmail.com", "viscommercemeeting@gmail.com", "purvisehgal5@gmail.com", "amitdubey6261@gmail.com"],
        subject: "Your VisCommerce Demo is Confirmed – See You Soon!", // Subject line
        text: JSON.stringify(data), // plain text body
        html: `
      <!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Demo Booking Details</title>
  </head>
  <body>
    <h2 style="font-family: Arial, sans-serif; color: #333">
      Book Demo - Booking Details
    </h2>
    <table style="width: 600px; border-collapse: collapse; margin: 20px 0">
      <tr>
        <th
          style="
            padding: 10px;
            text-align: left;
            border: 1px solid #ddd;
            background-color: #f2f2f2;
            font-family: Arial, sans-serif;
          "
        >
          Name
        </th>
        <td
          style="
            padding: 10px;
            text-align: left;
            border: 1px solid #ddd;
            font-family: Arial, sans-serif;
          "
        >
         ${data?.name || ""}
        </td>
      </tr>
      <tr>
        <th
          style="
            padding: 10px;
            text-align: left;
            border: 1px solid #ddd;
            background-color: #f2f2f2;
            font-family: Arial, sans-serif;
          "
        >
          Email ID
        </th>
        <td
          style="
            padding: 10px;
            text-align: left;
            border: 1px solid #ddd;
            font-family: Arial, sans-serif;
          "
        >
          ${data?.email || ""}
        </td>
      </tr>
      <tr>
        <th
          style="
            padding: 10px;
            text-align: left;
            border: 1px solid #ddd;
            background-color: #f2f2f2;
            font-family: Arial, sans-serif;
          "
        >
          Phone No
        </th>
        <td
          style="
            padding: 10px;
            text-align: left;
            border: 1px solid #ddd;
            font-family: Arial, sans-serif;
          "
        >
          ${data?.phone || ""}
        </td>
      </tr>
      <tr>
        <th
          style="
            padding: 10px;
            text-align: left;
            border: 1px solid #ddd;
            background-color: #f2f2f2;
            font-family: Arial, sans-serif;
          "
        >
          Date
        </th>
        <td
          style="
            padding: 10px;
            text-align: left;
            border: 1px solid #ddd;
            font-family: Arial, sans-serif;
          "
        >
          ${data?.date || ""}
        </td>
      </tr>
      <tr>
        <th
          style="
            padding: 10px;
            text-align: left;
            border: 1px solid #ddd;
            background-color: #f2f2f2;
            font-family: Arial, sans-serif;
          "
        >
          Time & Time Zone
        </th>
        <td
          style="
            padding: 10px;
            text-align: left;
            border: 1px solid #ddd;
            font-family: Arial, sans-serif;
          "
        >
         ${formattedTimeAndZone}
        </td>
      </tr>
      <tr>
        <th
          style="
            padding: 10px;
            text-align: left;
            border: 1px solid #ddd;
            background-color: #f2f2f2;
            font-family: Arial, sans-serif;
          "
        >
          Enquired on
        </th>
        <td
          style="
            padding: 10px;
            text-align: left;
            border: 1px solid #ddd;
            font-family: Arial, sans-serif;
          "
        >
          ${data?.addedon || ""}
        </td>
      </tr>
      <tr>
        <td colspan="2" style="padding: 20px; text-align: center">
          <a
            href="https://meet.google.com/bzg-ughc-kgq"
            target="_blank"
            style="
              background-color: #007bff;
              color: #ffffff;
              text-decoration: none;
              padding: 12px 20px;
              border-radius: 10px;
              display: inline-block;
            "
          >
            Join the Meeting
          </a>
        </td>
      </tr>
    </table>
  </body>
</html>

      `, // html body
      }
    );
    // sending mail to the users: the previous template, kept so we can switch back (USE_NEW_DEMO_EMAIL=false)
    const sendLegacyUserMail = () => sendMail(
      {
        from: MAIL_FROM, // sender address
        to: [data.email], // list of receivers
        subject: "Your VisCommerce Demo is Confirmed – See You Soon!", // Subject line
        //text: JSON.stringify(data), // plain text body
        html: `
    <!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Demo Confirmation</title>
  </head>
  <body style="margin: 0; padding: 0; background-color: #f4f4f4">
    <table
      width="100%"
      cellpadding="0"
      cellspacing="0"
      border="0"
      style="margin-top: 10px"
    >
      <tr>
        <td align="center">
          <table
            width="500"
            cellpadding="0"
            cellspacing="0"
            border="0"
            style="
              background: #ffffff;
              border-radius: 8px;
              box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
              text-align: center;
            "
          >
            <!-- Main Image -->
            <tr>
              <td>
                <img
                  src="https://d3t7cnf9sa42u5.cloudfront.net/websiteAssets/mailAssets/1.webp"
                  alt="Company Logo"
                  width="100%"
                  style="border-radius: 5px; max-width: 600px; display: block"
                />
              </td>
            </tr>

            <!-- Content -->
            <tr>
              <td
                align="left"
                style="
                  padding: 20px 20px 5px 20px;
                  font-size: 16px;
                  font-family: Arial, Helvetica, sans-serif;
                  color: #333;
                "
              >
                <p>Hi ${data?.name || ""},</p>
                <p>Thank you for scheduling a demo with VisCommerce!</p>
                <p>Your session is confirmed for:</p>
              </td>
            </tr>

            <!-- Details Section -->
            <tr>
              <td
                align="left"
                style="background: #f9f9f9; padding: 15px; border-radius: 5px"
              >
                <p style="margin: 0; padding-bottom: 10px">
                  📅 <strong>Date:</strong> <span>${data?.date || ""}</span>
                </p>

                <p style="margin: 0; padding-bottom: 10px">
                  ⏰ <strong>Time & Time Zone:</strong> <span>${formattedTimeAndZone}</span>
                </p>

                <p style="margin: 0">
                  🔗 <strong>GMeet:</strong>
                  <a
                    target="_blank"
                    href="https://meet.google.com/bzg-ughc-kgq"
                    style="color: #007bff; text-decoration: none"
                  >
                    Join Meeting
                  </a>
                </p>
              </td>
            </tr>

            <!-- Call to Action Button -->
            <tr>
              <td style="padding: 20px">
                <a
                  target="_blank"
                  href="https://meet.google.com/bzg-ughc-kgq"
                  style="
                    background-color: #007bff;
                    color: #ffffff;
                    text-decoration: none;
                    padding: 12px 20px;
                    border-radius: 10px;
                    display: inline-block;
                  "
                >
                  Join the Meeting
                </a>
              </td>
            </tr>

            <!-- Image Gallery -->
            <tr>
              <td>
                <img
                  src="https://d3t7cnf9sa42u5.cloudfront.net/websiteAssets/mailAssets/3.webp"
                  alt="Image 1"
                  width="100%"
                  style="max-width: 600px; display: block"
                />
              </td>
            </tr>
            <tr>
              <td>
                <img
                  src="https://d3t7cnf9sa42u5.cloudfront.net/websiteAssets/mailAssets/4.webp"
                  alt="Image 2"
                  width="100%"
                  style="max-width: 600px; display: block"
                />
              </td>
            </tr>
            <tr>
              <td>
                <img
                  src="https://d3t7cnf9sa42u5.cloudfront.net/websiteAssets/mailAssets/5.webp"
                  alt="Image 3"
                  width="100%"
                  style="max-width: 600px; display: block"
                />
              </td>
            </tr>
            <tr>
              <td>
                <img
                  src="https://d3t7cnf9sa42u5.cloudfront.net/websiteAssets/mailAssets/6.webp"
                  alt="Image 4"
                  width="100%"
                  style="max-width: 600px; display: block"
                />
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>


    `, // html body
      }
    );
    // New confirmation email (src/emails/demoConfirmation.ts). Set USE_NEW_DEMO_EMAIL=false to send the previous one.
    const useNew = String(process.env.USE_NEW_DEMO_EMAIL ?? "true").toLowerCase() !== "false";
    const sendUserMail = useNew ? sendNewDemoConfirmation(data) : sendLegacyUserMail();
    await Promise.all([sendOfficialMail, sendUserMail]);
    console.log("Emails sent successfully.");
    return { success: true };
  }
  catch (error) {
    console.error("Error sending emails:", error);
    return { success: false };
  }
};

/** The new confirmation. Refuses to send a broken email: a missing date, time or link throws before anything is sent. */
export const sendNewDemoConfirmation = async (data: any, to?: string) => {
  const input = buildDemoEmailInput(data);
  const email = renderDemoEmail(input);
  if (/{{|}}/.test(email.html) || /{{|}}/.test(email.text)) throw new Error("Demo email still has an unfilled placeholder");
  const address = to || String(data?.email || "").trim();
  if (!address) throw new Error("Demo booking has no email address");
  return sendMail({ to: [address], subject: email.subject, html: email.html, text: email.text, replyTo: ["info@viscommerce.com"] });
};

function formatTimeAMPM(timeStr: string): string {
  if (!timeStr) return "";
  const parts = timeStr.split(":");
  const hourStr = parts[0] || "10";
  const minStr = parts[1] || "00";
  let hour = parseInt(hourStr, 10);
  const min = minStr;
  const ampm = hour >= 12 ? "PM" : "AM";
  hour = hour % 12;
  hour = hour ? hour : 12; // 0 should be 12
  return `${hour}:${min} ${ampm}`;
}

function formatTimeAndZone(dateStr: string | undefined, timeStr: string | undefined, ianaTimeZone: string | undefined): string {
  try {
    const tz = String(ianaTimeZone || '').trim();
    const tStr = String(timeStr || '').trim();
    const dStr = String(dateStr || '').trim();

    if (!tStr) return "";
    if (!tz) return formatTimeAMPM(tStr);

    // Parse date from DD/MM/YYYY
    let year = new Date().getFullYear();
    let month = new Date().getMonth();
    let day = new Date().getDate();
    if (dStr) {
      const parts = dStr.split('/');
      if (parts.length === 3) {
        const p0 = parts[0] || "1";
        const p1 = parts[1] || "1";
        const p2 = parts[2] || "2026";
        day = parseInt(p0, 10);
        month = parseInt(p1, 10) - 1; // 0-based month
        year = parseInt(p2, 10);
      }
    }

    // Create a Date at 12:00:00 UTC on the target day.
    // This avoids date shifts across time zones while still getting the correct DST state for that day.
    const referenceDate = new Date(Date.UTC(year, month, day, 12, 0, 0));

    // Get Timezone Abbreviation
    let tzAbbr = "";
    try {
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: tz,
        timeZoneName: "short"
      }).formatToParts(referenceDate);
      const tzPart = parts.find(p => p.type === "timeZoneName");
      if (tzPart) {
        tzAbbr = tzPart.value;
      }
    } catch (e) {}

    // Fallback to en-IN locale if tzAbbr is generic GMT/UTC (e.g. for Indian Standard Time)
    if (!tzAbbr || tzAbbr.startsWith("GMT") || tzAbbr.startsWith("UTC")) {
      try {
        const parts = new Intl.DateTimeFormat("en-IN", {
          timeZone: tz,
          timeZoneName: "short"
        }).formatToParts(referenceDate);
        const tzPart = parts.find(p => p.type === "timeZoneName");
        if (tzPart && !tzPart.value.startsWith("GMT") && !tzPart.value.startsWith("UTC")) {
          tzAbbr = tzPart.value;
        }
      } catch (e) {}
    }

    // Get GMT Offset
    let offsetStr = "";
    try {
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: tz,
        timeZoneName: "longOffset"
      }).formatToParts(referenceDate);
      const offsetPart = parts.find(p => p.type === "timeZoneName");
      if (offsetPart) {
        offsetStr = offsetPart.value; // e.g. GMT-05:00 or GMT+05:30
        // Format GMT-05:00 to GMT-5:00
        offsetStr = offsetStr.replace(/GMT([-+])0(\d)/, "GMT$1$2");
      }
    } catch (e) {}

    // Format timezone abbreviation vs GMT offset nicely
    let tzDisplay = "";
    if (tzAbbr && !tzAbbr.startsWith("GMT") && !tzAbbr.startsWith("UTC")) {
      tzDisplay = `${tzAbbr} (${offsetStr || tzAbbr})`;
    } else {
      tzDisplay = offsetStr || tzAbbr || "";
    }

    const formattedTime = formatTimeAMPM(tStr);
    return `${formattedTime} ${tzDisplay} — ${tz}`;
  } catch (err) {
    console.error("Error formatting timezone:", err);
    return `${timeStr || ""} ${ianaTimeZone || ""}`;
  }
}

// mail template for Pricing & Catalog Scoping inquiries
export const sendPricingInquiryMail_Template = async (data: any): Promise<{ success: boolean }> => {

  try {
    const timeZone = data?.timeZone || "UTC";
    const addedOn = data?.addedon || new Date().toLocaleDateString("en-GB");

    // 1. Send official notification mail to the internal team
    const sendOfficialMail = sendMail(
      {
        from: MAIL_FROM,
        to: [
          "viscommerceform@gmail.com",
          "rktumuluri63@gmail.com",
          "rk@viscommerce.com",
          "aditya.tumuluri@gmail.com",
          "viscommercemeeting@gmail.com",
          "purvisehgal5@gmail.com",
          "Heena@viscommerce.com",
          "amitdubey6261@gmail.com",
        ],
        subject: `New Pricing & Catalog Sizing Inquiry: ${data?.company || data?.name || "Prospect"}`,
        text: JSON.stringify(data),
        html: `
      <!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Pricing &amp; Catalog Scoping Inquiry</title>
  </head>
  <body style="font-family: Arial, sans-serif; color: #333; margin: 0; padding: 20px; background-color: #f9f9f9;">
    <div style="max-width: 600px; margin: 0 auto; background: #ffffff; padding: 25px; border-radius: 8px; border: 1px solid #e0e0e0;">
      <h2 style="color: #ff4c42; margin-top: 0; font-size: 22px; border-bottom: 2px solid #ff4c42; padding-bottom: 10px;">
        New Pricing &amp; SKU Scoping Request
      </h2>
      <p style="font-size: 14px; color: #666; margin-bottom: 20px;">
        A lighting manufacturer/prospect submitted their catalog sizing details through the VisCommerce Pricing Page.
      </p>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 25px;">
        <tr>
          <th style="padding: 10px 12px; text-align: left; border: 1px solid #eee; background-color: #f7f7f7; font-size: 14px; width: 35%;">Prospect Name</th>
          <td style="padding: 10px 12px; text-align: left; border: 1px solid #eee; font-size: 14px; font-weight: bold;">${data?.name || "N/A"}</td>
        </tr>
        <tr>
          <th style="padding: 10px 12px; text-align: left; border: 1px solid #eee; background-color: #f7f7f7; font-size: 14px;">Work Email</th>
          <td style="padding: 10px 12px; text-align: left; border: 1px solid #eee; font-size: 14px;"><a href="mailto:${data?.email}" style="color: #ff4c42; text-decoration: none;">${data?.email || "N/A"}</a></td>
        </tr>
        <tr>
          <th style="padding: 10px 12px; text-align: left; border: 1px solid #eee; background-color: #f7f7f7; font-size: 14px;">Company / Brand</th>
          <td style="padding: 10px 12px; text-align: left; border: 1px solid #eee; font-size: 14px;">${data?.company || "N/A"}</td>
        </tr>
        <tr>
          <th style="padding: 10px 12px; text-align: left; border: 1px solid #eee; background-color: #f7f7f7; font-size: 14px;">Phone / WhatsApp</th>
          <td style="padding: 10px 12px; text-align: left; border: 1px solid #eee; font-size: 14px;">${data?.phone || "Not provided"}</td>
        </tr>
        <tr>
          <th style="padding: 10px 12px; text-align: left; border: 1px solid #eee; background-color: #f7f7f7; font-size: 14px;">Estimated SKU Volume</th>
          <td style="padding: 10px 12px; text-align: left; border: 1px solid #eee; font-size: 14px; color: #ff4c42; font-weight: bold;">${data?.skuQuantity || "Not specified"}</td>
        </tr>
        <tr>
          <th style="padding: 10px 12px; text-align: left; border: 1px solid #eee; background-color: #f7f7f7; font-size: 14px;">Catalog URL / Notes</th>
          <td style="padding: 10px 12px; text-align: left; border: 1px solid #eee; font-size: 14px; white-space: pre-wrap;">${data?.notes || "None provided"}</td>
        </tr>
        <tr>
          <th style="padding: 10px 12px; text-align: left; border: 1px solid #eee; background-color: #f7f7f7; font-size: 14px;">Submitted On</th>
          <td style="padding: 10px 12px; text-align: left; border: 1px solid #eee; font-size: 14px;">${addedOn} (${timeZone})</td>
        </tr>
      </table>
      <div style="text-align: center; margin-top: 15px;">
        <a href="mailto:${data?.email}?subject=Re:%20VisCommerce%20Spaces365%20Catalog%20Sizing%20Proposal" style="background-color: #ff4c42; color: #ffffff; text-decoration: none; padding: 10px 20px; border-radius: 6px; font-weight: bold; display: inline-block;">Reply to Prospect</a>
      </div>
    </div>
  </body>
</html>
        `,
      }
    );

    // 2. Send confirmation email to the prospect
    const sendUserMail = sendMail(
      {
        from: MAIL_FROM,
        to: [data.email],
        subject: "We've Received Your Spaces365 Catalog Scoping Request – VisCommerce",
        html: `
    <!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Scoping Request Confirmation</title>
  </head>
  <body style="margin: 0; padding: 0; background-color: #f4f4f4; font-family: Arial, Helvetica, sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top: 15px; margin-bottom: 30px;">
      <tr>
        <td align="center">
          <table width="550" cellpadding="0" cellspacing="0" border="0" style="background: #ffffff; border-radius: 8px; box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08); overflow: hidden;">
            <!-- Header Banner -->
            <tr>
              <td>
                <img
                  src="https://d3t7cnf9sa42u5.cloudfront.net/websiteAssets/mailAssets/1.webp"
                  alt="VisCommerce Spaces365"
                  width="100%"
                  style="border-radius: 8px 8px 0 0; max-width: 550px; display: block;"
                />
              </td>
            </tr>

            <!-- Main Content -->
            <tr>
              <td style="padding: 24px 24px 10px 24px; color: #333; font-size: 15px; line-height: 1.6;">
                <h2 style="color: #111; font-size: 20px; margin-top: 0; margin-bottom: 12px;">
                  Hi ${data?.name || "there"},
                </h2>
                <p style="margin: 0 0 14px 0;">
                  Thank you for submitting your catalog requirements to <strong>VisCommerce</strong>!
                </p>
                <p style="margin: 0 0 16px 0; color: #555;">
                  Our lighting solutions engineering team is reviewing your estimated luminaire volume and catalog details. We will prepare a customized 3D digital twin proposal calibrated to your SKU footprint and photometric requirements.
                </p>
              </td>
            </tr>

            <!-- Scoping Details Box -->
            <tr>
              <td style="padding: 0 24px 20px 24px;">
                <div style="background: #f9f9f9; padding: 16px; border-radius: 8px; border-left: 4px solid #ff4c42;">
                  <p style="margin: 0 0 8px 0; font-size: 14px;">
                    📦 <strong>Estimated SKU Volume:</strong> <span>${data?.skuQuantity || "Custom Sizing"}</span>
                  </p>
                  <p style="margin: 0 0 8px 0; font-size: 14px;">
                    🏢 <strong>Company / Brand:</strong> <span>${data?.company || "Not specified"}</span>
                  </p>
                  <p style="margin: 0; font-size: 14px;">
                    📝 <strong>Status:</strong> <span style="color: #2e7d32; font-weight: bold;">Scoping Evaluation in Progress</span>
                  </p>
                </div>
              </td>
            </tr>

            <!-- Live Walkthrough Call-To-Action -->
            <tr>
              <td style="padding: 0 24px 24px 24px; text-align: center;">
                <div style="background: #fff6f5; border: 1px dashed #ff9e97; border-radius: 8px; padding: 18px;">
                  <p style="margin: 0 0 12px 0; font-size: 14px; font-weight: 600; color: #111;">
                    Prefer an immediate live technical walkthrough of Spaces365?
                  </p>
                  <a
                    target="_blank"
                    href="https://meet.google.com/bzg-ughc-kgq"
                    style="
                      background: linear-gradient(135deg, #ff4c42 0%, #e02f25 100%);
                      color: #ffffff;
                      text-decoration: none;
                      padding: 12px 24px;
                      border-radius: 9999px;
                      font-weight: bold;
                      font-size: 14px;
                      display: inline-block;
                      box-shadow: 0 4px 10px rgba(255, 76, 66, 0.3);
                    "
                  >
                    Join Live Google Meet Room
                  </a>
                </div>
              </td>
            </tr>

            <!-- Feature Showcase Images -->
            <tr>
              <td>
                <img
                  src="https://d3t7cnf9sa42u5.cloudfront.net/websiteAssets/mailAssets/3.webp"
                  alt="Spaces365 Lighting Showcase"
                  width="100%"
                  style="max-width: 550px; display: block;"
                />
              </td>
            </tr>
            <tr>
              <td>
                <img
                  src="https://d3t7cnf9sa42u5.cloudfront.net/websiteAssets/mailAssets/4.webp"
                  alt="Spaces365 Photometrics"
                  width="100%"
                  style="max-width: 550px; display: block;"
                />
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="padding: 20px; text-align: center; font-size: 12px; color: #888; background: #fafafa; border-top: 1px solid #eee;">
                <p style="margin: 0 0 4px 0;">© ${new Date().getFullYear()} VisCommerce. All rights reserved.</p>
                <p style="margin: 0;">Enterprise 3D Digital Twins &amp; Photometric Lighting Commerce</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>
        `,
      }
    );

    await Promise.all([sendOfficialMail, sendUserMail]);
    console.log("Pricing inquiry emails sent successfully.");
    return { success: true };
  } catch (error) {
    console.error("Error sending pricing inquiry emails:", error);
    return { success: false };
  }
};