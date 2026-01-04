import nodemailer from "nodemailer";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

// Ensure environment variables are set
if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
  throw new Error("Email credentials are not set in environment variables");
}

// Create the transporter
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false, // Use STARTTLS instead of SSL
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
  logger: true, // Log SMTP activity
  debug: true, // Enable debugging
});

// Exported function to handle email requests




// import nodemailer from "nodemailer";
// import dotenv from "dotenv";

// // Load environment variables
// dotenv.config();

// const gmail = nodemailer.createTransport({
//   service: "Gmail",
//   host: "smtp.ethereal.email",
//   port: 587,
//   secure: false, // true for port 465, false for other ports
//   auth: {
//     user: process.env.EMAIL_USER, // Use environment variables for credentials
//     pass: process.env.EMAIL_PASS,
//   },
// });

// const sent = async (req, res) => {
//   const mailOptions = {
//     from: process.env.EMAIL_USER,
//     to: req.body.to || "default@example.com", // Allows dynamic recipient or a default
//     subject: req.body.subject || "Hello from Nodemailer",
//     text: req.body.text || "This is my test mail",
//   };

//   try {
//     const info = await gmail.sendMail(mailOptions);
//     res.send({
//       message: "Mail sent successfully",
//       info: info.response,
//     });
//   } catch (error) {
//     res.send({
//       message: "Failed to send mail",
//       error: error.message,
//     });
//   }
// };

// export default sent;