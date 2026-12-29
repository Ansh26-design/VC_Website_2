import express, { Request, Response } from "express";
import { sendBookADemoMail_Template, sendPricingInquiryMail_Template } from "./mailer";
import { insertData, insertPricingInquiryData } from "./services";
import { isBlockedBookingDate } from "./blockedDates";
const router = express.Router();

router.get("/api", (req: Request, res: Response) => {
  res.send("home Route");
});

// book demo feature end point
router.post("/api/book-demo", async (req: Request, res: Response) => {
  console.log("Book Demo Request Body:", req.body);

  const {
    name,
    email,
    phone,
    date,
    time,
    timeZone,
    addedon,
    notes,
    company,
    skuQuantity,
  } = req.body;

  // If this is a pricing inquiry sent to /api/book-demo fallback endpoint
  if (notes && notes.includes("[PRICING SCOPING")) {
    try {
      await insertPricingInquiryData(
        name,
        email,
        company || "",
        phone || "",
        skuQuantity || "",
        notes,
        timeZone || "",
        addedon || ""
      );

      const emailResponse = await sendPricingInquiryMail_Template(req.body);
      if (emailResponse.success) {
        return res.status(200).send({ message: "Pricing inquiry recorded. Confirmation emails sent." });
      } else {
        return res.status(200).send({ message: "Pricing inquiry recorded successfully." });
      }
    } catch (err) {
      console.error("Error handling pricing request at book-demo fallback:", err);
      return res.status(200).send({ message: "Request received." });
    }
  }

  // Holidays (Dec 25, Jan 1) are never bookable, even if a request skips the form.
  if (isBlockedBookingDate(date)) {
    return res.status(400).send({
      code: "BLOCKED_DATE",
      message: "That day is not available for a demo session. Please pick another weekday.",
    });
  }

  try {
    const nameStr = (name || "").trim();
    const spaceIndex = nameStr.indexOf(" ");
    const firstName = spaceIndex === -1 ? nameStr : nameStr.slice(0, spaceIndex);
    const lastName = spaceIndex === -1 ? "" : nameStr.slice(spaceIndex + 1);

    // Insert data into the database
    console.log("Inserting data into the database...");
    const isInserted = await insertData(
      firstName,
      lastName,
      email,
      notes || "",
      phone,
      company || "",
      date,
      time,
      timeZone,
      addedon
    );

    if (isInserted) {
      console.log("Data inserted successfully. Sending email...");

      // Send the confirmation email
      const emailResponse = await sendBookADemoMail_Template(req.body);

      if (emailResponse.success) {
        // Send success response
        res
          .status(200)
          .send({ message: "Demo booking successful. Emails sent." });
      } else {
        // Email sending failed
        res.status(500).send({
          message: "Demo booking saved but email confirmation failed.",
        });
      }
    }
  } catch (error) {
    console.error("Error during demo booking process:", error);
    res
      .status(500)
      .send({ message: "An error occurred while booking the demo." });
  }
});

// Pricing & catalog scoping inquiry endpoint
router.post("/api/pricing-inquiry", async (req: Request, res: Response) => {
  console.log("Pricing Inquiry Request Body:", req.body);

  const {
    name,
    email,
    phone,
    company,
    skuQuantity,
    notes,
    timeZone,
    addedon,
  } = req.body;

  if (!email || !name) {
    return res.status(400).send({ message: "Name and Email are required." });
  }

  try {
    const defaultAddedOn = addedon || new Date().toLocaleDateString("en-GB");
    const defaultTimeZone = timeZone || "UTC";

    // 1. Insert into database
    console.log("Inserting pricing inquiry into DB...");
    await insertPricingInquiryData(
      name,
      email,
      company || "",
      phone || "",
      skuQuantity || "",
      notes || "",
      defaultTimeZone,
      defaultAddedOn
    );

    // 2. Send notification & confirmation emails
    console.log("Sending pricing inquiry emails...");
    const emailResponse = await sendPricingInquiryMail_Template({
      name,
      email,
      phone,
      company,
      skuQuantity,
      notes,
      timeZone: defaultTimeZone,
      addedon: defaultAddedOn,
    });

    if (emailResponse.success) {
      res.status(200).send({
        message: "Pricing scoping request received. Confirmation emails sent.",
      });
    } else {
      res.status(200).send({
        message: "Pricing scoping request saved successfully.",
      });
    }
  } catch (error) {
    console.error("Error during pricing inquiry submission:", error);
    res.status(500).send({
      message: "An error occurred while processing your pricing inquiry.",
    });
  }
});

router.get("*", (req: Request, res: Response) => {
  res.send("Resource Not found!");
});

export default router;

