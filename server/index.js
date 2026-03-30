import express from "express";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import { sendDownloadEmail } from "./mail.js";
import { generateDriveLink } from "./drive.js";

dotenv.config();

const app = express();
app.use(bodyParser.json());

const payments = new Map(); // simple DB (replace later)

app.post("/webhook/binance", async (req, res) => {
  try {
    const data = req.body;

    // ⚠️ In production verify Binance signature here

    if (data.status === "SUCCESS") {
      const email = data.buyerEmail || "test@email.com";

      // Generate secure Google Drive link
      const downloadLink = await generateDriveLink();

      // Store access
      payments.set(email, downloadLink);

      // Send email
      await sendDownloadEmail(email, downloadLink);

      console.log("✅ Payment processed:", email);
    }

    res.sendStatus(200);
  } catch (err) {
    console.error(err);
    res.sendStatus(500);
  }
});

// Optional: manual access endpoint
app.get("/access", (req, res) => {
  const { email } = req.query;

  if (payments.has(email)) {
    res.json({ link: payments.get(email) });
  } else {
    res.status(404).json({ error: "No payment found" });
  }
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
