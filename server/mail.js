import nodemailer from "nodemailer";

export async function sendDownloadEmail(email, link) {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  await transporter.sendMail({
    from: `"Crypto Kit" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Your Download is Ready",
    html: `
      <h2>Payment Confirmed ✅</h2>
      <p>Click below to download your product:</p>
      <a href="${link}">Download Now</a>
    `,
  });
}
