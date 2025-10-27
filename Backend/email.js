import dotenv  from "dotenv";
import nodemailer from "nodemailer";
dotenv.config()
export const sendMail = async (name, email, subject, message) => {
  // Configure Gmail transporter
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.GMAIL_USER,     
      pass: process.env.GMAIL_PASS, 
    },
  });

  // Email content
  const mailOptions = {
    from: process.env.GMAIL_USER,
    to: process.env.GMAIL_USER, 
    subject: `New message from ${name}: ${subject}`,
    text: `Email: ${email}\n\nMessage:\n${message}`,
  };

  // Send
  await transporter.sendMail(mailOptions);
  console.log("✅ Email sent successfully!");
};
