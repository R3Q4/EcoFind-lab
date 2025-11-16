import nodemailer from 'nodemailer'
import dotenv from 'dotenv'
dotenv.config()

// nodemailer transporter configured to use Gmail
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  },
})

// sends emailer using configured Gmail transporter
export async function send(email, url, sub, msg) {

  const mailOptions = {
    from: `"Ecofind" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: sub,
    html: `
      <h2>Welcome to Ecofind!</h2>
      <p>${msg}</p>
      <a href="${url}">${url}</a>
      <br><br>
      <p>If you didn’t create an account, you can ignore this email.</p>
    `,
  }

  await transporter.sendMail(mailOptions)
}