"use server";

import nodemailer from "nodemailer";
import clientPromise from "@/lib/mongodb";

export async function submitContact(formData: FormData) {
  try {
    const name = formData.get("name") as string;
    const phone = formData.get("phone") as string;
    const email = formData.get("email") as string;
    const projectType = formData.get("projectType") as string;
    const budget = formData.get("budget") as string;
    const message = formData.get("message") as string;

    // Save to MongoDB
    try {
      const client = await clientPromise;
      const db = client.db();
      const leadsCollection = db.collection("leads");
      await leadsCollection.insertOne({
        name,
        phone,
        email,
        projectType,
        budget,
        message,
        createdAt: new Date(),
      });
    } catch (dbError) {
      console.error("Error saving lead to database:", dbError);
      // We continue to send the email even if DB fails
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 465,
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const mailOptions = {
      from: process.env.SMTP_USER, // Sender address
      to: process.env.SMTP_USER, // Send to yourself
      replyTo: email, // Reply to the person who filled out the form
      subject: `New Inquiry from ${name} - Newangle Studio`,
      text: `
Name: ${name}
Email: ${email}
Phone: ${phone}
Project Type: ${projectType || "Not specified"}
Budget: ${budget || "Not specified"}

Message:
${message}
      `,
      html: `
        <h3>New Inquiry from Newangle Studio Website</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Project Type:</strong> ${projectType || "Not specified"}</p>
        <p><strong>Budget:</strong> ${budget || "Not specified"}</p>
        <br/>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, "<br>")}</p>
      `,
    };

    await transporter.sendMail(mailOptions);
    return { success: true };
  } catch (error) {
    console.error("Error sending email:", error);
    return { success: false, error: "Failed to send message." };
  }
}
