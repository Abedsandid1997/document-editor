import express from "express";
import { verifyToken } from "../../middleware/auth.js";
import sgMail from "@sendgrid/mail";
import User from "../../models/User.js";

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

const router = express.Router();

router.post("/documents/:id/share", verifyToken, async (req, res) => {
  if (!req.isAuth) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  const { email, name } = req.body;
  const { id } = req.params;

  if (!email || !name)
    return res.status(400).json({ message: "Email is required" });

  try {
    const url = `${process.env.APP_URL}/edit/${id}`;

    const msg = {
      to: email,
      from: { name: "SSR Editor", email: process.env.VERIFIED_EMAIL },
      subject: `${name} invited you to collaborate on a document`,
      text: `Hi there! ${name} has shared a document with you. Click the link to open it: ${url}`,
      html: `
            <div style="font-family: Arial, sans-serif; background-color: #f4f4f4; padding: 40px; text-align: center;">
              <div style="max-width: 600px; background: white; margin: 0 auto; padding: 30px; border-radius: 12px; box-shadow: 0 4px 10px rgba(0,0,0,0.1);">
                <h1 style="color: #333;">📄 SSR Editor</h1>
                <h2 style="color: #444;">${name} invited you to collaborate</h2>
                <p style="font-size: 16px; color: #555;">
                  You’ve been invited to view and edit a document in <strong>SSR Editor</strong>.
                </p>

                <a href="${url}" 
                  style="display: inline-block; background-color: #4f46e5; color: white; padding: 14px 28px; border-radius: 8px; text-decoration: none; font-weight: bold; margin-top: 20px;">
                  Open Document
                </a>

                <p style="color: #777; margin-top: 30px; font-size: 13px;">
                  If the button doesn’t work, copy and paste this link into your browser:
                </p>
                <p style="color: #555; word-break: break-all; font-size: 13px;">${url}</p>

                <hr style="margin: 30px 0; border: none; border-top: 1px solid #eee;" />
                <p style="color: #999; font-size: 12px;">This invitation was sent via SSR Editor. Please do not reply to this email.</p>
              </div>
            </div>
  `,
    };
    await sgMail.send(msg);

    res.status(200).json({ message: "Invitation sent!" });
  } catch (err) {
    console.error("SendGrid error:", err.response?.body || err.message || err);
    res
      .status(500)
      .json({ message: "Failed to send email", error: err.message });
  }
});

router.get("/", verifyToken, async (req, res) => {
  try {
    const users = await User.find().select("name email");
    return res.status(200).json(users);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
});

export default router;
